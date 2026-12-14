# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: kiosk_session_log_service.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database.kiosk_session_log_repository import (
    KioskSessionLogRepository,
)


class KioskSessionLogService:

    def __init__(self):

        self.repository = KioskSessionLogRepository()

    def create_event(
        self,
        event_type,
        device_identifier,
        user_agent,
        ip_address,
    ):

        self.repository.create_event(
            event_type=event_type,
            device_identifier=device_identifier,
            user_agent=user_agent,
            ip_address=ip_address,
        )

    def get_latest(self, limit=100):

        return self.repository.get_latest(limit=limit)