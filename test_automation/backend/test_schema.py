# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: test_schema.py
# Copyright: BigJ @2026
# --------------------------------

import pytest

from packages.database.db_utils import get_connection

pytestmark = pytest.mark.integration

EXPECTED_TABLES = {
    "hosts",
    "visitors",
    "nda_versions",
    "nda_documents",
    "visits",
    "signatures",
    "notifications",
    "audit_log",
}


def test_schema():
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("""
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema='public'
        """)
        tables = {row[0] for row in cur.fetchall()}
    finally:
        conn.close()

    missing = EXPECTED_TABLES - tables
    assert not missing, f"Missing database tables: {sorted(missing)}"
