# --------------------------------
# Visitor Management System
# Version 0.1.7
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

    def get_signed_visitors(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    s.signed_at,
                    v.first_name,
                    v.last_name,
                    v.company,
                    h.first_name,
                    h.last_name,
                    s.signature_data
                FROM signatures s
                JOIN visits vs
                    ON s.visit_id = vs.id
                JOIN visitors v
                    ON vs.visitor_id = v.id
                JOIN hosts h
                    ON vs.host_id = h.id
                ORDER BY s.signed_at DESC
            """)

            return [
                {
                    "signed_at": row[0],
                    "visitor_first_name": row[1],
                    "visitor_last_name": row[2],
                    "company": row[3],
                    "host_first_name": row[4],
                    "host_last_name": row[5],
                    "signature_data": row[6],
                }
                for row in cur.fetchall()
            ]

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