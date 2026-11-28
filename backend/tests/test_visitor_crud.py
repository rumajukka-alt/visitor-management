# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: test_visitor_crud.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path
import uuid

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.db_utils import get_connection


def test_visitor_crud():

    conn = get_connection()

    try:

        visitor_id = str(uuid.uuid4())

        cur = conn.cursor()

        print()
        print("Visitor CRUD Test")
        print("-----------------")

        # CREATE

        cur.execute(
            """
            INSERT INTO visitors
            (
                id,
                first_name,
                last_name,
                company,
                email
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                visitor_id,
                "Test",
                "Visitor",
                "Visitor Management Test",
                "test.visitor@example.com"
            )
        )

        conn.commit()

        print("[PASS] CREATE")

        # READ

        cur.execute(
            """
            SELECT
                first_name,
                last_name
            FROM visitors
            WHERE id = %s
            """,
            (visitor_id,)
        )

        row = cur.fetchone()

        assert row is not None
        assert row[0] == "Test"
        assert row[1] == "Visitor"

        print("[PASS] READ")

        # UPDATE

        cur.execute(
            """
            UPDATE visitors
            SET company = %s
            WHERE id = %s
            """,
            (
                "Updated Company",
                visitor_id
            )
        )

        conn.commit()

        cur.execute(
            """
            SELECT company
            FROM visitors
            WHERE id = %s
            """,
            (visitor_id,)
        )

        row = cur.fetchone()

        assert row[0] == "Updated Company"

        print("[PASS] UPDATE")

        # DELETE

        cur.execute(
            """
            DELETE FROM visitors
            WHERE id = %s
            """,
            (visitor_id,)
        )

        conn.commit()

        cur.execute(
            """
            SELECT COUNT(*)
            FROM visitors
            WHERE id = %s
            """,
            (visitor_id,)
        )

        count = cur.fetchone()[0]

        assert count == 0

        print("[PASS] DELETE")

        print()
        print("OVERALL RESULT")
        print("--------------")
        print("TC-DB-003 PASS")

        return True

    except Exception as e:

        print()
        print("[FAIL]")
        print(str(e))

        return False

    finally:

        conn.close()


if __name__ == "__main__":
    test_visitor_crud()