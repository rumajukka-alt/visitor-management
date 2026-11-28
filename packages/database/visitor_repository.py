# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: visitor_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class VisitorRepository:

    def get_all(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute(
                """
                SELECT
                    id,
                    first_name,
                    last_name,
                    company,
                    email,
                    phone,
                    created_at
                FROM visitors
                ORDER BY last_name, first_name
                """
            )

            return cur.fetchall()

        finally:

            conn.close()


    def get_by_id(self, visitor_id):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute(
                """
                SELECT
                    id,
                    first_name,
                    last_name,
                    company,
                    email,
                    phone
                FROM visitors
                WHERE id = %s
                """,
                (visitor_id,)
            )

            return cur.fetchone()

        finally:

            conn.close()


    def count(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute(
                """
                SELECT COUNT(*)
                FROM visitors
                """
            )

            return cur.fetchone()[0]

        finally:

            conn.close()