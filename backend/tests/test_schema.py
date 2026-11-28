# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: test_schema.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


EXPECTED_TABLES = [
    "hosts",
    "visitors",
    "nda_versions",
    "visits",
    "signatures",
    "notifications",
    "audit_log"
]


def test_schema():

    conn = get_connection()

    cur = conn.cursor()

    cur.execute("""
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema='public'
    """)

    tables = [row[0] for row in cur.fetchall()]

    success = True

    print()
    print("Schema Verification")
    print("-------------------")

    for table in EXPECTED_TABLES:

        if table in tables:

            print(f"[PASS] {table}")

        else:

            print(f"[FAIL] {table}")
            success = False

    conn.close()

    return success


if __name__ == "__main__":
    test_schema()