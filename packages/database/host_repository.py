# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: host_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class HostRepository:

    def get_all(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    id,
                    employee_id,
                    first_name,
                    last_name,
                    email,
                    active
                FROM hosts
                ORDER BY last_name, first_name
            """)

            return cur.fetchall()

        finally:

            conn.close()

    def count(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT COUNT(*)
                FROM hosts
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()