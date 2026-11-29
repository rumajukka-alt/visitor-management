# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: test_db_connection.py
# Copyright: BigJ @2026
# --------------------------------


import pytest

from packages.database.db_utils import get_connection

pytestmark = pytest.mark.integration


def test_connection():
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT version();")
        result = cur.fetchone()
        assert result is not None
        assert "PostgreSQL" in result[0]
    finally:
        conn.close()