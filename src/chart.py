from datetime import date, timedelta
from math import nan
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
from matplotlib import font_manager

from fetch import MARKET_CONTRACTS, RETAIL_BRANDS, Quote
from store import DATA_DIR

CHINESE_FONTS = ("Noto Sans CJK SC", "Source Han Sans SC", "Microsoft YaHei", "PingFang SC", "SimHei")
ENGLISH = {
    "周大福": "Chow Tai Fook",
    "老凤祥": "Lao Feng Xiang",
    "中国黄金": "China Gold",
    "周生生": "Chow Sang Sang",
    "六福珠宝": "Luk Fook",
    "上金所 Au99.99": "SGE Au99.99",
    "上金所 Ag(T+D)": "SGE Ag(T+D)",
}


def render_chart(history: list[Quote], today: date, metal: str) -> Path:
    font = next((name for name in CHINESE_FONTS
                 if any(item.name == name for item in font_manager.fontManager.ttflist)), None)
    is_gold = metal == "黄金"
    output = DATA_DIR / ("chart_gold.png" if is_gold else "chart_silver.png")
    benchmarks = [name for name, (_, kind, _) in MARKET_CONTRACTS.items() if kind == metal]
    names = [*RETAIL_BRANDS, *benchmarks]
    series = {name: {} for name in names}
    for q in history:
        if q.metal == metal and q.brand in series:
            series[q.brand][q.day] = float(q.price)

    with plt.rc_context({"font.family": font or "DejaVu Sans", "axes.unicode_minus": False}):
        fig, ax = plt.subplots(figsize=(10, 5.2) if is_gold else (8, 3.5), layout="constrained")
        try:
            first_day = min((day for values in series.values() for day in values), default=today)
            days = [first_day + timedelta(days=i) for i in range((today - first_day).days + 1)]
            for name, values in series.items():
                if values:
                    ax.plot(days, [values.get(day, nan) for day in days],
                            "--" if name in benchmarks else "-", marker=".", linewidth=1.7,
                            label=name if font else ENGLISH[name])
            if any(series.values()):
                ax.legend(ncols=2 if is_gold else 1, loc="best")
            else:
                ax.text(0.5, 0.5, "暂无价格记录" if font else "No price records",
                        ha="center", va="center", transform=ax.transAxes)
            ax.set_xlim(first_day - timedelta(days=1), today + timedelta(days=1))
            locator = mdates.AutoDateLocator(minticks=3, maxticks=8)
            ax.xaxis.set_major_locator(locator)
            ax.xaxis.set_major_formatter(mdates.ConciseDateFormatter(locator))
            ax.set_xlabel("日期" if font else "Date")
            ax.set_ylabel("元/克" if font else "CNY/g")
            title = ("黄金零售价与上金所收盘价" if is_gold else "白银价格走势") if font else (
                "Gold retail prices and SGE close" if is_gold else "Silver price trend")
            ax.set_title(title)
            ax.grid(alpha=0.25)
            fig.savefig(output, dpi=150)
        finally:
            plt.close(fig)
    return output
