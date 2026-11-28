# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: signature_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class SignatureRepository:

    def get_all(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    id,
                    visit_id,
                    signed_at
                FROM signatures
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
                FROM signatures
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()