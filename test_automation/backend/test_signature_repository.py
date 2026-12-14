# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_signature_repository.py
# Copyright: BigJ @2026
# --------------------------------

from datetime import datetime, timezone

from packages.database import signature_repository


class FakeCursor:
    def __init__(self, rows):
        self.rows = rows
        self.query = None

    def execute(self, query):
        self.query = query

    def fetchall(self):
        return self.rows


class FakeConnection:
    def __init__(self, rows):
        self.fake_cursor = FakeCursor(rows)
        self.closed = False

    def cursor(self):
        return self.fake_cursor

    def close(self):
        self.closed = True


def test_signed_visitor_report_returns_signature_and_related_names(monkeypatch):
    signed_at = datetime(2026, 12, 1, 16, 15, tzinfo=timezone.utc)
    signature_data = "data:image/png;base64,signature"
    connection = FakeConnection(
        [(signed_at, "Äino", "Örn", "Ångström Oy", "Matti", "Meikäläinen", signature_data)]
    )
    monkeypatch.setattr(
        signature_repository, "get_connection", lambda: connection
    )

    result = signature_repository.SignatureRepository().get_signed_visitors()

    assert result == [
        {
            "signed_at": signed_at,
            "visitor_first_name": "Äino",
            "visitor_last_name": "Örn",
            "company": "Ångström Oy",
            "host_first_name": "Matti",
            "host_last_name": "Meikäläinen",
            "signature_data": signature_data,
        }
    ]
    assert "JOIN visits" in connection.fake_cursor.query
    assert "JOIN visitors" in connection.fake_cursor.query
    assert "JOIN hosts" in connection.fake_cursor.query
    assert "ORDER BY s.signed_at DESC" in connection.fake_cursor.query
    assert connection.closed
