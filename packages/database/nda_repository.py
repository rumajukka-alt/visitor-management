# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: nda_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class NdaRepository:

    def get_active(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    id,
                    version_number,
                    title,
                    document_text
                FROM nda_versions
                WHERE is_active = TRUE
                LIMIT 1
            """)

            return cur.fetchone()

        finally:

            conn.close()

    def count(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT COUNT(*)
                FROM nda_versions
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()