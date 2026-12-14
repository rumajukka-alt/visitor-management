# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: kiosk_session_log_repository.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database.db_utils import get_connection


class KioskSessionLogRepository:

    def create_event(
        self,
        event_type,
        device_identifier,
        user_agent,
        ip_address,
    ):

        conn = get_connection()

        try:

            with conn:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        INSERT INTO kiosk_session_log (
                            event_type,
                            device_identifier,
                            user_agent,
                            ip_address
                        )
                        VALUES (%s, %s, %s, %s)
                        """,
                        (
                            event_type,
                            device_identifier,
                            user_agent,
                            ip_address,
                        ),
                    )

        finally:

            conn.close()

    def get_latest(self, limit=100):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute(
                """
                SELECT
                    id,
                    event_type,
                    device_identifier,
                    created_at
                FROM kiosk_session_log
                ORDER BY created_at DESC, id DESC
                LIMIT %s
                """,
                (limit,),
            )

            return [
                {
                    "id": row[0],
                    "event_type": row[1],
                    "device_identifier": row[2],
                    "created_at": row[3],
                }
                for row in cur.fetchall()
            ]

        finally:

            conn.close()