# --------------------------------
# Visitor Management System
# Version 0.1.6
# File: nda_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class NdaRepository:

    def get_active(self, language_code="fi"):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    id,
                    version,
                    language_code,
                    title,
                    content
                FROM nda_documents
                WHERE active = TRUE
                    AND language_code = %s
                ORDER BY created_at DESC
                LIMIT 1
            """, (language_code,))

            return cur.fetchone()

        finally:

            conn.close()

    def count(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT COUNT(*)
                FROM nda_documents
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()