# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_copyright_repository.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database import copyright_repository


class FakeCursor:
    def __init__(self, row):
        self.row = row
        self.query = None

    def execute(self, query):
        self.query = query

    def fetchone(self):
        return self.row


class FakeConnection:
    def __init__(self, row):
        self.fake_cursor = FakeCursor(row)
        self.closed = False

    def cursor(self):
        return self.fake_cursor

    def close(self):
        self.closed = True


def test_get_info_returns_copyright_fields_from_database(monkeypatch):
    connection = FakeConnection(("BigJ", 2026, "Confidential"))
    monkeypatch.setattr(copyright_repository, "get_connection", lambda: connection)

    result = copyright_repository.CopyrightRepository().get_info()

    assert result == {
        "copyright": "BigJ",
        "year": 2026,
        "status": "Confidential",
    }
    assert "FROM copyright_info" in connection.fake_cursor.query
    assert connection.closed


def test_get_info_returns_none_when_no_record_exists(monkeypatch):
    connection = FakeConnection(None)
    monkeypatch.setattr(copyright_repository, "get_connection", lambda: connection)

    result = copyright_repository.CopyrightRepository().get_info()

    assert result is None
    assert connection.closed