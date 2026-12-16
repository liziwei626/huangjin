from datetime import date, timedelta, datetime
from html import escape
import json
from pathlib import Path
from shutil import copyfile
from zoneinfo import ZoneInfo

from fetch import MARKET_CONTRACTS, MARKET_URL, RETAIL_BRANDS, RETAIL_URL, Quote

HISTORY_DAYS = 30
REPO_ASSETS = Path(__file__).resolve().parents[1] / "assets"
CHART_ASSETS = ("echarts.min.js", "charts.js")


def history_table(today: date, history: list[Quote]) -> str:
    first_day = today - timedelta(days=HISTORY_DAYS - 1)
    by_day: dict[date, dict[str, "object"]] = {}
    for quote in history:
        if quote.metal == "黄金" and quote.brand in RETAIL_BRANDS and quote.day >= first_day:
            by_day.setdefault(quote.day, {})[quote.brand] = quote.price
    if not by_day:
        return '<p class="panel">暂无历史记录，需要先积累数据或运行 <code>python src/backfill.py</code> 回补。</p>'
    head = "".join(f'<th scope="col">{escape(brand)}</th>' for brand in RETAIL_BRANDS)
    body = []
    for day in sorted(by_day, reverse=True):
        cells = "".join(
            f'<td>{by_day[day][brand]:.2f}</td>' if brand in by_day[day] else '<td class="missing">—</td>'
            for brand in RETAIL_BRANDS)
        body.append(f'<tr><th scope="row">{day}</th>{cells}</tr>')
    return (f'<div class="table-wrap history"><table><thead><tr><th scope="col">日期</th>{head}</tr></thead>'
            f'<tbody>{"".join(body)}</tbody></table></div>')


def chart_payload(today: date, history: list[Quote]) -> dict:
    first_day = today - timedelta(days=HISTORY_DAYS - 1)
    benchmarks = {name for name, (_, _, _) in MARKET_CONTRACTS.items()}

    def series_for(names: list[str], metal: str) -> list[dict]:
        result = []
        for name in names:
            points = sorted((q.day, q.price) for q in history
                            if q.metal == metal and q.brand == name and q.day >= first_day)
            result.append({"name": name, "dashed": name in benchmarks,
                           "values": [[day.isoformat(), float(price)] for day, price in points]})
        return result

    return {
        "gold": {"series": series_for([*RETAIL_BRANDS, "上金所 Au99.99"], "黄金")},
        "silver": {"series": series_for(["上金所 Ag(T+D)"], "白银")},
    }


def prices_payload(today: date, generated_at: str, quotes: list[Quote], history: list[Quote],
                   partial: bool) -> dict:
    """App 与小组件使用的数据接口：仅包含结构化报价，无 HTML。"""
    current = {(q.brand, q.metal): q for q in quotes}
    brand_history: dict[str, dict] = {}
    for quote in history:
        if quote.metal == "黄金" and quote.brand in RETAIL_BRANDS:
            brand_history.setdefault(quote.brand, {})[quote.day] = quote.price

    gold = []
    for brand in RETAIL_BRANDS:
        quote = current.get((brand, "黄金"))
        if quote is None:
            gold.append({"brand": brand, "price": None, "date": None, "change": None})
            continue
        earlier = [day for day in brand_history.get(brand, {}) if day < quote.day]
        prior = brand_history[brand][max(earlier)] if earlier else None
        change = f"{(quote.price / prior - 1):+.2%}" if prior is not None else None
        gold.append({"brand": brand, "price": float(quote.price),
                     "date": quote.day.isoformat(), "change": change})

    market = []
    for brand, (_, metal, _) in MARKET_CONTRACTS.items():
        quote = current.get((brand, metal))
        market.append({"name": brand, "metal": metal,
                       "price": float(quote.price) if quote else None,
                       "date": quote.day.isoformat() if quote else None})

    trend = chart_payload(today, history)
    return {"generated_at": generated_at, "partial": partial, "gold": gold,
            "market": market, "trend": trend}


def write_site(output: Path, today: date, quotes: list[Quote], history: list[Quote],
               partial: bool) -> None:
    current = {(q.brand, q.metal): q for q in quotes}
    brand_history: dict[str, dict] = {}
    for quote in history:
        if quote.metal == "黄金" and quote.brand in RETAIL_BRANDS:
            brand_history.setdefault(quote.brand, {})[quote.day] = quote.price
    rows = []
    for brand in RETAIL_BRANDS:
        quote = current.get((brand, "黄金"))
        if quote is None:
            rows.append(f'<tr><th scope="row">{escape(brand)}</th><td>获取失败</td><td>—</td><td>—</td></tr>')
            continue
        earlier = [day for day in brand_history.get(brand, {}) if day < quote.day]
        prior = brand_history[brand][max(earlier)] if earlier else None
        change = f"{(quote.price / prior - 1):+.2%}" if prior is not None else "—"
        rows.append(f'<tr><th scope="row">{escape(brand)}</th><td>{quote.price:.2f}</td>'
                    f'<td>{change}</td><td>{quote.day}</td></tr>')

    benchmarks = []
    for brand, (_, metal, _) in MARKET_CONTRACTS.items():
        quote = current.get((brand, metal))
        price = f"{quote.price:.2f} 元/克" if quote else "获取失败"
        caption = f"交易日 {quote.day}" if quote else "本次无收盘价"
        benchmarks.append(f'<div class="metric"><span>{escape(brand)}</span>'
                          f'<strong>{price}</strong><small>{caption}</small></div>')

    output.mkdir(parents=True, exist_ok=True)
    assets_dir = output / "assets"
    assets_dir.mkdir(exist_ok=True)
    for name in CHART_ASSETS:
        copyfile(REPO_ASSETS / name, assets_dir / name)
    payload = json.dumps(chart_payload(today, history), ensure_ascii=False).replace("</", "<\\/")
    (output / "prices.json").write_text(
        json.dumps(prices_payload(today,
                                  datetime.now(ZoneInfo("Asia/Shanghai")).isoformat(timespec="seconds"),
                                  quotes, history, partial), ensure_ascii=False), encoding="utf-8")

    status = '<p class="warning">本次更新有缺项，请查看报价表。走势图可能包含此前的历史报价。</p>' if partial else ''
    history_rows = history_table(today, history)
    quote_days = [q.day for q in quotes if q.metal == "黄金" and q.brand in RETAIL_BRANDS]
    if quote_days and max(quote_days) < today:
        stamp = (f'<p class="warning">源站最新报价日期为 {max(quote_days)}，'
                 f'尚未更新至 {today}，表中价格为该日实际报价。</p>')
    else:
        stamp = ''
    (output / "index.html").write_text(f'''<!-- Generated by Trae Work -->
<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>金银价格日报</title>
<style>
:root {{ --bg:#f6f3eb; --bg2:#fffdfa; --ink:#25261f; --muted:#5d6255; --rule:#ded9cb; --accent:#755019;
  --c1:#3f6fa5; --c2:#c25b33; --c3:#4d8b58; --c4:#8a5fa8; --c5:#b5446e; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--bg); color:var(--ink); font:16px/1.65 system-ui,"Noto Sans SC",sans-serif; }}
.wrap {{ width:min(960px,calc(100% - 2rem)); margin:auto; }}
header {{ padding:3rem 0 1.4rem; border-top:5px solid var(--accent); }}
h1 {{ margin:0; font-size:clamp(2rem,6vw,3.5rem); line-height:1.15; }}
h2,figcaption {{ margin:0 0 .8rem; font-size:1.25rem; font-weight:700; }}
header p,small,footer {{ color:var(--muted); }}
main {{ display:grid; gap:1.15rem; }}
.panel,.metric {{ background:var(--bg2); border:1px solid var(--rule); border-radius:12px; padding:clamp(.9rem,3vw,1.5rem); margin:0; }}
.market {{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; }}
.metric {{ display:grid; gap:.2rem; }}
.metric strong {{ color:var(--accent); font-size:1.5rem; }}
.table-wrap {{ overflow:auto; max-height:600px; }}
table {{ border-collapse:collapse; width:100%; min-width:280px; }}
th,td {{ padding:.55rem .4rem; border-bottom:1px solid var(--rule); text-align:left; }}
th:not(:first-child),td {{ text-align:right; font-variant-numeric:tabular-nums; }}
img {{ width:100%; height:auto; display:block; }}
a {{ color:var(--accent); }}
.chart-figure {{ margin:0; }}
.chart {{ width:100%; height:420px; }}
.chart.small {{ height:300px; }}
.warning {{ border-left:4px solid var(--accent); padding:.7rem 1rem; margin:0; background:var(--bg2); }}
.history table {{ min-width:620px; }}
.history thead th {{ position:sticky; top:0; background:var(--bg2); box-shadow:inset 0 -1px 0 var(--rule); }}
.history td.missing {{ color:var(--muted); }}
.history th:first-child,.history td:first-child {{ text-align:left; font-variant-numeric:tabular-nums; }}
footer {{ padding:1.4rem 0 2rem; }}
@media (max-width:480px) {{ .market {{ grid-template-columns:1fr; }} header {{ padding-top:1.8rem; }} }}
</style>
</head>
<body>
<header><div class="wrap"><h1>金银价格日报</h1><p>更新日期 <time datetime="{today}">{today}</time>（北京时间）</p></div></header>
<main class="wrap">
{status}
{stamp}
<section class="panel"><h2>品牌黄金零售价 <sup><a href="#cite-1">[1]</a></sup></h2>
<div class="table-wrap"><table>
<thead><tr><th scope="col">品牌</th><th scope="col">元/克</th><th scope="col">较上一层报价</th><th scope="col">报价日期</th></tr></thead>
<tbody>{''.join(rows)}</tbody></table></div>
<small>“—”表示缺少可比的上一日报价。当日未获取到品牌白银零售价。</small></section>
<section class="panel"><h2>近 {HISTORY_DAYS} 天品牌黄金零售价</h2>
{history_rows}
<small>单位元/克。“—”表示该日无公开报价，多为周末或补录源缺口，未做插值。</small></section>
<section><h2>上金所收盘价 <sup><a href="#cite-2">[2]</a></sup></h2><div class="market">{''.join(benchmarks)}</div></section>
<section class="panel chart-figure"><figcaption>黄金走势（近 {HISTORY_DAYS} 天，含上金所 Au99.99 参照）</figcaption>
<div id="chart-gold" class="chart"></div></section>
<section class="panel chart-figure"><figcaption>白银大盘走势（近 {HISTORY_DAYS} 天，上金所 Ag(T+D)）</figcaption>
<div id="chart-silver" class="chart small"></div></section>
</main>
<footer class="wrap"><div class="sources"><h2>数据来源</h2><ol>
<li id="cite-1"><a href="{escape(RETAIL_URL, quote=True)}" target="_blank" rel="noopener">金价查询网（第三方聚合）</a></li>
<li id="cite-2"><a href="{escape(MARKET_URL, quote=True)}" target="_blank" rel="noopener">上海黄金交易所每日行情</a></li>
</ol></div><p>价格仅供参考，不构成投资建议。</p></footer>
<noscript><p class="wrap">需要启用 JavaScript 才能查看交互走势图。</p></noscript>
<script id="chart-data" type="application/json">{payload}</script>
<script src="assets/echarts.min.js"></script>
<script src="assets/charts.js"></script>
</body>
</html>
''', encoding="utf-8")
