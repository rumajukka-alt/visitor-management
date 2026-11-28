# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: test_db_connection.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


def test_connection():

    try:

        conn = get_connection()

        cur = conn.cursor()

        cur.execute("SELECT version();")

        result = cur.fetchone()

        print("PASS")
        print(result)

        conn.close()

        return True

    except Exception as e:

        print("FAIL")
        print(str(e))

        return False


if __name__ == "__main__":
    test_connection()