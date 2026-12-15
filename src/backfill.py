"""回补品牌黄金零售价历史，写入 SQLite 供走势图使用。

数据源（均为公开聚合页，逐项失败并记录，不编造缺失数据）：
A. 金价查询网每日品牌报价文章——sitemap 枚举 /hot/ 栏目，覆盖近几天的全部品牌。
B. 金投网品牌行情周报——表格含「日期 | 价格（元/克）」，仅工作日。
   周大福/周生生/六福珠宝的周报从品牌专栏页枚举；老凤祥专栏未列出周报，
   通过同日其他品牌周报的相邻文章 ID 探测（按标题确认，不猜测价格）。
   中国黄金在金投网无专栏与周报，其历史仅来自来源 A。
"""
import argparse
import logging
import re
import sys
from datetime import date, timedelta
from decimal import Decimal
from pathlib import Path
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch import RETAIL_BRANDS, RETAIL_URL, Quote, session_for_sources
from store import read_history, save_quotes

SITEMAP_URL = urljoin(RETAIL_URL, "sitemap.xml")
HJJ_PRICE_RE = re.compile(r"(\d+(?:\.\d+)?)\s*元/克")
DATE_RE = re.compile(r"\d{4}-\d{2}-\d{2}")
FULL_DATE_RE = re.compile(r"(\d{4})[-年](\d{1,2})[-月](\d{1,2})日?")
WEEKLY_TITLE_RE = re.compile(r"近一周(周大福|周生生|老凤祥|六福|中国黄金)黄金行情周报")
CNGOLD_MATTERS = {"周大福": "zhoudafu", "周生生": "zhoushenshen", "六福珠宝": "liufu"}
CNGOLD_HOME = "https://gold.cngold.org/"
CNGOLD_LABELS = {"六福": "六福珠宝"}
MIN_PRICE, MAX_PRICE = Decimal(100), Decimal(5000)


def parse_date_node(soup) -> date | None:
    node = soup.select_one("time, .time, .date, [class*=date], [class*=times]")
    if node:
        match = FULL_DATE_RE.search(node.get_text())
        if match:
            return date(*(int(part) for part in match.groups()))
    match = FULL_DATE_RE.search(soup.title.get_text()) if soup.title else None
    return date(*(int(part) for part in match.groups())) if match else None


def collect_hjj(session, today, first_day, failures):
    """来源 A：金价查询网每日品牌文章。"""
    by_day: dict[date, dict[str, tuple[Decimal, str]]] = {}
    try:
        response = session.get(SITEMAP_URL, timeout=(8, 15))
        response.raise_for_status()
        urls = re.findall(r"<loc>(https://[^<]*/hot/[^<]*\.html)</loc>", response.text)
    except (requests.RequestException, ValueError) as exc:
        failures.append(f"金价查询网站点地图读取失败：{exc}")
        logging.error("%s", failures[-1])
        return by_day
    if not urls:
        failures.append("金价查询网站点地图中没有 /hot/ 文章")
        return by_day
    for url in sorted(urls):
        try:
            response = session.get(url, timeout=(8, 15))
            response.raise_for_status()
            soup = BeautifulSoup(response.content, "html.parser", from_encoding="utf-8")
            day = parse_date_node(soup)
            prices = {}
            if day:
                for table in soup.select("table"):
                    header = [cell.get_text(strip=True) for cell in table.select("tr th")]
                    if "品牌" not in header:
                        continue
                    for row in table.select("tr")[1:]:
                        cells = [cell.get_text(strip=True) for cell in row.select("td")]
                        if len(cells) < 3:
                            continue
                        label = cells[0].replace("内地", "")
                        if label not in RETAIL_BRANDS:
                            continue
                        for index in range(1, len(cells) - 1):
                            if "黄金" in cells[index] and "回收" not in cells[index] and "金条" not in cells[index]:
                                match = HJJ_PRICE_RE.fullmatch(cells[index + 1])
                                if match:
                                    price = Decimal(match.group(1))
                                    if MIN_PRICE <= price <= MAX_PRICE:
                                        prices.setdefault(label, price)
                                break
        except (requests.RequestException, ValueError) as exc:
            failures.append(f"金价查询网 {url} 解析失败：{exc}")
            logging.error("%s", failures[-1])
            continue
        if day is None or not (first_day <= day <= today) or not prices:
            continue
        bucket = by_day.setdefault(day, {})
        for label, price in prices.items():
            if label not in bucket or len(prices) > 1:
                bucket[label] = (price, url)
    return by_day


def weekly_links_from_page(session, page_url, failures):
    links = {}
    try:
        response = session.get(page_url, timeout=(8, 15))
        response.raise_for_status()
        soup = BeautifulSoup(response.content, "html.parser", from_encoding="utf-8")
    except (requests.RequestException, ValueError) as exc:
        failures.append(f"金投网 {page_url} 读取失败：{exc}")
        logging.error("%s", failures[-1])
        return links
    for a in soup.select("a[href]"):
        href, title = a.get("href", ""), a.get_text(strip=True)
        match = WEEKLY_TITLE_RE.search(title)
        if match and "/c/2026-" in href:
            brand = CNGOLD_LABELS.get(match.group(1), match.group(1))
            links.setdefault((brand, urljoin(page_url, href)), title)
    return links


def parse_weekly(session, brand, url, first_day, today):
    """解析周报的「日期 | 价格」表。返回 {date: price}，失败抛异常。"""
    response = session.get(url, timeout=(8, 15))
    response.raise_for_status()
    soup = BeautifulSoup(response.content, "html.parser", from_encoding="utf-8")
    prices = {}
    for table in soup.select("table"):
        for row in table.select("tr"):
            cells = [cell.get_text(strip=True) for cell in row.select("th,td")]
            if len(cells) < 2 or not DATE_RE.fullmatch(cells[0]):
                continue
            day = date.fromisoformat(cells[0])
            match = re.fullmatch(r"(\d+(?:\.\d+)?)", cells[1])
            if match and first_day <= day <= today:
                price = Decimal(match.group(1))
                if MIN_PRICE <= price <= MAX_PRICE:
                    prices.setdefault(day, price)
    if not prices:
        raise ValueError("周报中没有有效日期价格行")
    return prices


def article_id(url):
    match = re.search(r"/c(\d+)\.html", url)
    return int(match.group(1)) if match else None


def probe_brand_weekly(session, brand, known, failures):
    """专栏未列出周报的品牌：从其他品牌同日周报的相邻文章 ID 探测，按标题确认。"""
    label = CNGOLD_LABELS.get(brand, brand)
    week_samples = {}
    for urls in known.values():
        for url in urls:
            match = re.search(r"/c/(\d{4}-\d{2}-\d{2})/", url)
            if match:
                week_samples.setdefault(match.group(1), url)
    found = {}
    for day_dir, sample in sorted(week_samples.items()):
        base = article_id(sample)
        if base is None:
            continue
        for delta in tuple(range(-8, 0)) + tuple(range(1, 9)):
            candidate = re.sub(r"/c\d+\.html", f"/c{base + delta}.html", sample)
            try:
                response = session.get(candidate, timeout=(8, 15))
                response.raise_for_status()
                soup = BeautifulSoup(response.content, "html.parser", from_encoding="utf-8")
            except requests.RequestException as exc:
                logging.info("探测 %s 未命中（%s）", candidate.rsplit('/', 1)[-1], type(exc).__name__)
                continue
            title = soup.title.get_text(strip=True) if soup.title else ""
            if f"近一周{label}黄金行情周报" in title:
                found[candidate] = title
                break
    return found


def collect_cngold(session, today, first_day, failures):
    """来源 B：金投网周报。返回 {brand: {url: title}} 与逐周探测结果。"""
    known: dict[str, dict[str, str]] = {}  # brand -> url -> title
    for (brand, url), title in weekly_links_from_page(session, CNGOLD_HOME, failures).items():
        known.setdefault(brand, {})[url] = title
    for brand, slug in CNGOLD_MATTERS.items():
        for (b, url), title in weekly_links_from_page(
                session, f"https://www.cngold.org/matter/{slug}/", failures).items():
            if b == brand:
                known.setdefault(brand, {})[url] = title

    for brand in RETAIL_BRANDS:
        if brand not in known:
            for url, title in probe_brand_weekly(session, brand, known, failures).items():
                known.setdefault(brand, {})[url] = title

    collected: dict[str, list] = {}
    for brand, urls in known.items():
        if brand not in RETAIL_BRANDS:
            continue
        for url in urls:
            published = re.search(r"/c/(\d{4}-\d{2}-\d{2})/", url)
            if published and date.fromisoformat(published.group(1)) < first_day:
                logging.info("跳过窗口外周报 %s", url)
                continue
            try:
                prices = parse_weekly(session, brand, url, first_day, today)
            except (requests.RequestException, ValueError) as exc:
                failures.append(f"金投网 {brand} 周报 {url} 解析失败：{exc}")
                logging.error("%s", failures[-1])
                continue
            for day, price in prices.items():
                collected.setdefault(brand, []).append((day, price, url))
    return collected


def backfill(today, days):
    first_day = today - timedelta(days=days - 1)
    failures: list[str] = []
    with session_for_sources() as session:
        weekly = collect_cngold(session, today, first_day, failures)
        hjj = collect_hjj(session, today, first_day, failures)

    merged: dict[tuple[date, str], Quote] = {}
    for brand, rows in weekly.items():
        if brand not in RETAIL_BRANDS:
            continue
        for day, price, url in rows:
            merged.setdefault((day, brand), Quote(day, brand, "黄金", price, url))
    for day, bucket in hjj.items():
        for label, (price, url) in bucket.items():
            merged[(day, label)] = Quote(day, label, "黄金", price, url)

    existing = {(q.day, q.brand) for q in read_history(today, days * 2)}
    quotes = [q for key, q in sorted(merged.items()) if key not in existing]
    return quotes, failures


def main():
    parser = argparse.ArgumentParser(description="回补品牌黄金零售价历史")
    parser.add_argument("--days", type=int, default=31, help="回补最近多少天（默认 31）")
    parser.add_argument("--dry-run", action="store_true", help="只打印结果，不写入数据库")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    today = date.today()
    quotes, failures = backfill(today, args.days)
    by_brand = {}
    for quote in quotes:
        by_brand.setdefault(quote.brand, []).append(quote)
    for brand, items in by_brand.items():
        span = f"{min(q.day for q in items)} ~ {max(q.day for q in items)}"
        print(f"{brand}：新增 {len(items)} 天（{span}）")
    missing = [brand for brand in RETAIL_BRANDS if brand not in by_brand]
    if missing:
        print(f"本次未新增历史记录的品牌：{'、'.join(missing)}")
    for failure in failures:
        print(f"失败：{failure}")
    if args.dry_run:
        return int(bool(failures) and not quotes)
    if quotes:
        save_quotes(quotes)
        print(f"已写入 {len(quotes)} 条记录到数据库")
    return int(bool(failures) and not quotes)


if __name__ == "__main__":
    raise SystemExit(main())
