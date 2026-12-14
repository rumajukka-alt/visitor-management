# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: copyright_repository.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database.db_utils import get_connection


class CopyrightRepository:

    def get_info(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    copyright,
                    year,
                    status
                FROM copyright_info
                WHERE id = 1
            """)

            row = cur.fetchone()
            if row is None:
                return None

            return {
                "copyright": row[0],
                "year": row[1],
                "status": row[2],
            }

        finally:

            conn.close()