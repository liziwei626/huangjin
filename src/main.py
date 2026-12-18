import argparse
import logging
import os
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from dotenv import load_dotenv

from decimal import Decimal

from chart import render_chart
from fetch import MARKET_CONTRACTS, RETAIL_BRANDS, fetch_quotes
from notify import notify
from site_report import write_site
from store import DATA_DIR, read_history, save_quotes


def main() -> int:
    parser = argparse.ArgumentParser(description="采集金银价格，生成日报")
    parser.add_argument("--dry-run", action="store_true", help="保存数据并生成图表，在终端显示日报")
    parser.add_argument("--site", type=Path, metavar="DIR", help="生成 GitHub Pages 静态网站")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    load_dotenv(DATA_DIR.parent / ".env")
    today = datetime.now(ZoneInfo("Asia/Shanghai")).date()
    quotes, failures = fetch_quotes(today)
    quotes = filter_sane(quotes, failures)
    charts = []
    history = []
    try:
        save_quotes(quotes)
        history = read_history(today)
        for metal in ("黄金", "白银"):
            charts.append(render_chart(history, today, metal))
    except Exception as exc:
        logging.exception("保存数据或生成图表失败")
        failures.append(f"保存数据或生成图表失败（{type(exc).__name__}）")

    current = {(q.brand, q.metal): q for q in quotes}
    brand_history: dict[str, dict] = {}
    for quote in history:
        if quote.metal == "黄金" and quote.brand in RETAIL_BRANDS:
            brand_history.setdefault(quote.brand, {})[quote.day] = quote.price
    lines = [f"{today} 金银价格日报（北京时间）", "", "品牌 | 黄金零售价（元/克） | 较上一层报价 | 报价日期"]
    for brand in RETAIL_BRANDS:
        key = (brand, "黄金")
        quote = current.get(key)
        if quote is None:
            lines.append(f"{brand} | 数据获取失败 | |")
            continue
        earlier = [day for day in brand_history.get(brand, {}) if day < quote.day]
        prior = brand_history[brand][max(earlier)] if earlier else None
        change = f"{(quote.price / prior - 1):+.2%}" if prior is not None else ""
        lines.append(f"{brand} | {quote.price:.2f} | {change} | {quote.day}")

    lines += ["", "大盘参考（最近交易日收盘价）"]
    for brand, (_, metal, _) in MARKET_CONTRACTS.items():
        quote = current.get((brand, metal))
        lines.append(f"{brand}：{quote.price:.2f} 元/克（交易日 {quote.day}）"
                     if quote else f"{brand}：数据获取失败")
    lines += ["", "当日未获取到品牌白银零售价", "白银图展示上金所 Ag(T+D) 历史收盘价。"]
    if failures:
        lines += ["", "本次运行错误", *failures]
    lines += ["", "价格仅供参考，不构成投资建议。"]

    body = "\n".join(lines)
    subject = f"{'[部分或全部失败] ' if failures else ''}{today} 金银价格日报"
    if args.site:
        write_site(args.site, today, quotes, history, bool(failures))
    has_channel = any(os.getenv(key, "").strip() for key in ("SMTP_HOST", "WEBHOOK_URL"))
    if args.dry_run or (args.site and not has_channel):
        print(body)
        return int(bool(failures))
    sent = notify(subject, body, charts)
    return int(bool(failures) or not sent)


def filter_sane(quotes: list, failures: list[str]) -> list:
    """写入前校验报价在合理区间，防止源站脏数据污染走势图与通知。"""
    ranges = {"黄金": (Decimal("100"), Decimal("3000")), "白银": (Decimal("0.5"), Decimal("100"))}
    kept = []
    for quote in quotes:
        low, high = ranges.get(quote.metal, (Decimal(0), Decimal("100000")))
        if not (low <= quote.price <= high):
            failures.append(
                f"{quote.brand} {quote.metal} 报价 {quote.price} 元/克超出合理区间，已忽略")
            continue
        kept.append(quote)
    return kept


if __name__ == "__main__":
    raise SystemExit(main())
