# --------------------------------
# Visitor Management System
# Version 0.1.5
# File: test_seed_data.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.db_utils import get_connection

pytestmark = pytest.mark.integration


def validate_count(cur, table, expected):
    cur.execute(f"SELECT COUNT(*) FROM {table}")
    return cur.fetchone()[0]


def test_seed_data():
    conn = get_connection()
    try:
        cur = conn.cursor()
        expected_counts = {
            "hosts": 5,
            "visitors": 5,
            "visits": 5,
            "signatures": 5,
        }
        counts = {
            table: validate_count(cur, table, expected)
            for table, expected in expected_counts.items()
        }
    finally:
        conn.close()

    for table, expected in expected_counts.items():
        assert counts[table] >= expected, (
            f"{table} has {counts[table]} rows; expected at least {expected}"
        )