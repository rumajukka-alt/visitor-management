# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: visit_repository.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.db_utils import get_connection


class VisitRepository:

    def get_all(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    vs.id,
                    v.first_name,
                    v.last_name,
                    h.first_name,
                    h.last_name,
                    vs.status,
                    vs.actual_arrival
                FROM visits vs
                JOIN visitors v
                    ON vs.visitor_id = v.id
                JOIN hosts h
                    ON vs.host_id = h.id
                ORDER BY vs.actual_arrival DESC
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
                FROM visits
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()