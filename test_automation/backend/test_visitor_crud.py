# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: test_visitor_crud.py
# Copyright: BigJ @2026
# --------------------------------

import sys
import uuid
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.db_utils import get_connection

pytestmark = pytest.mark.integration


def test_visitor_crud():
    visitor_id = str(uuid.uuid4())
    conn = get_connection()
    try:
        cur = conn.cursor()

        cur.execute(
            """
            INSERT INTO visitors
                (id, first_name, last_name, company, email)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (
                visitor_id,
                "Test",
                "Visitor",
                "Visitor Management Test",
                "test.visitor@example.com",
            ),
        )
        cur.execute(
            "SELECT first_name, last_name FROM visitors WHERE id = %s",
            (visitor_id,),
        )
        assert cur.fetchone() == ("Test", "Visitor")

        cur.execute(
            "UPDATE visitors SET company = %s WHERE id = %s",
            ("Updated Company", visitor_id),
        )
        cur.execute(
            "SELECT company FROM visitors WHERE id = %s",
            (visitor_id,),
        )
        assert cur.fetchone() == ("Updated Company",)

        cur.execute("DELETE FROM visitors WHERE id = %s", (visitor_id,))
        cur.execute(
            "SELECT COUNT(*) FROM visitors WHERE id = %s",
            (visitor_id,),
        )
        assert cur.fetchone()[0] == 0
    finally:
        conn.rollback()
        conn.close()
