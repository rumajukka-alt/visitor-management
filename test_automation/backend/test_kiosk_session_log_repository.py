# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_kiosk_session_log_repository.py
# Copyright: BigJ @2026
# --------------------------------

from datetime import datetime, timezone
from uuid import UUID

from packages.database import kiosk_session_log_repository


class FakeCursor:
    def __init__(self, rows=None):
        self.rows = rows or []
        self.query = None
        self.params = None

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def execute(self, query, params=None):
        self.query = query
        self.params = params

    def fetchall(self):
        return self.rows


class FakeConnection:
    def __init__(self, rows=None):
        self.fake_cursor = FakeCursor(rows)
        self.closed = False

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def cursor(self):
        return self.fake_cursor

    def close(self):
        self.closed = True


def test_create_event_inserts_values_as_parameters(monkeypatch):
    connection = FakeConnection()
    monkeypatch.setattr(
        kiosk_session_log_repository,
        "get_connection",
        lambda: connection,
    )

    kiosk_session_log_repository.KioskSessionLogRepository().create_event(
        event_type="OPEN",
        device_identifier="kiosk-123",
        user_agent="Tablet browser",
        ip_address="192.0.2.10",
    )

    assert "INSERT INTO kiosk_session_log" in connection.fake_cursor.query
    assert "%s" in connection.fake_cursor.query
    assert connection.fake_cursor.params == (
        "OPEN",
        "kiosk-123",
        "Tablet browser",
        "192.0.2.10",
    )
    assert connection.closed


def test_get_latest_returns_log_events_newest_first(monkeypatch):
    event_id = UUID("00000000-0000-0000-0000-000000000001")
    created_at = datetime(2026, 12, 1, 17, 0, tzinfo=timezone.utc)
    connection = FakeConnection([(event_id, "CLOSE", "kiosk-123", created_at)])
    monkeypatch.setattr(
        kiosk_session_log_repository,
        "get_connection",
        lambda: connection,
    )

    result = kiosk_session_log_repository.KioskSessionLogRepository().get_latest(25)

    assert result == [
        {
            "id": event_id,
            "event_type": "CLOSE",
            "device_identifier": "kiosk-123",
            "created_at": created_at,
        }
    ]
    assert "ORDER BY created_at DESC" in connection.fake_cursor.query
    assert connection.fake_cursor.params == (25,)
    assert connection.closed