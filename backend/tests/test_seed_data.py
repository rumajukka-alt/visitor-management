# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: test_seed_data.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.db_utils import get_connection


def validate_count(cur, table, expected):

    cur.execute(f"SELECT COUNT(*) FROM {table}")

    count = cur.fetchone()[0]

    if count >= expected:
        print(f"[PASS] {table}: {count}")
        return True

    print(f"[FAIL] {table}: {count}")
    return False


def test_seed_data():

    conn = get_connection()

    try:

        cur = conn.cursor()

        print()
        print("Seed Data Validation")
        print("--------------------")

        results = []

        results.append(validate_count(cur, "hosts", 5))
        results.append(validate_count(cur, "visitors", 5))
        results.append(validate_count(cur, "visits", 5))
        results.append(validate_count(cur, "signatures", 5))

        print()

        if all(results):
            print("TC-DB-004 PASS")
        else:
            print("TC-DB-004 FAIL")

    finally:

        conn.close()


if __name__ == "__main__":
    test_seed_data()