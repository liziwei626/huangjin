import sqlite3
from contextlib import closing
from datetime import date, timedelta
from decimal import Decimal
from pathlib import Path

from fetch import Quote

DATA_DIR = Path(__file__).resolve().parents[1] / "data"
DB_PATH = DATA_DIR / "prices.db"


def save_quotes(quotes: list[Quote]) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(DB_PATH)) as conn, conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS prices (
                date TEXT NOT NULL,
                brand TEXT NOT NULL,
                metal TEXT NOT NULL CHECK (metal IN ('黄金', '白银')),
                price TEXT NOT NULL,
                source TEXT NOT NULL,
                PRIMARY KEY (date, brand, metal)
            )
        """)
        conn.executemany("""
            INSERT INTO prices (date, brand, metal, price, source) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT (date, brand, metal) DO UPDATE SET
                price = excluded.price, source = excluded.source
        """, [(q.day.isoformat(), q.brand, q.metal, str(q.price), q.source) for q in quotes])


def read_history(today: date, days: int = 90) -> list[Quote]:
    first_day = today - timedelta(days=days - 1)
    with closing(sqlite3.connect(DB_PATH)) as conn:
        rows = conn.execute("""
            SELECT date, brand, metal, price, source
            FROM prices WHERE date BETWEEN ? AND ? ORDER BY date, brand, metal
        """, (first_day.isoformat(), today.isoformat())).fetchall()
    return [Quote(date.fromisoformat(day), brand, metal, Decimal(price), source)
            for day, brand, metal, price, source in rows]
