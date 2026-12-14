# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_visitor_retention.py
# Copyright: BigJ @2026
# --------------------------------

import pytest

from backend.config import get_visitor_retention_days
from packages.database import visit_repository


class FakeCursor:
    def __init__(self):
        self.executions = []
        self.rowcount = 0
        self.rowcounts = [3, 2]

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        return False

    def execute(self, query, parameters):
        self.executions.append((query, parameters))
        self.rowcount = self.rowcounts[len(self.executions) - 1]


class FakeConnection:
    def __init__(self):
        self.fake_cursor = FakeCursor()
        self.closed = False

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        return False

    def cursor(self):
        return self.fake_cursor

    def close(self):
        self.closed = True


def test_retention_setting_reads_days_from_environment(monkeypatch):
    monkeypatch.setenv("VISITOR_RETENTION_DAYS", "2")

    assert get_visitor_retention_days() == 2


def test_retention_setting_defaults_to_365_days(monkeypatch):
    monkeypatch.delenv("VISITOR_RETENTION_DAYS", raising=False)

    assert get_visitor_retention_days() == 365


@pytest.mark.parametrize("value", ["0", "-1", "two"])
def test_retention_setting_rejects_invalid_values(monkeypatch, value):
    monkeypatch.setenv("VISITOR_RETENTION_DAYS", value)

    with pytest.raises(ValueError, match="positive integer"):
        get_visitor_retention_days()


def test_expired_visitors_and_signatures_are_anonymized(monkeypatch):
    connection = FakeConnection()
    monkeypatch.setattr(visit_repository, "get_connection", lambda: connection)

    result = visit_repository.VisitRepository().anonymize_expired_visitors(2)

    assert result == {"signatures": 3, "visitors": 2}
    assert connection.closed
    assert len(connection.fake_cursor.executions) == 2
    for query, parameters in connection.fake_cursor.executions:
        assert "signature.signed_at" in query
        assert "INTERVAL '1 day'" in query
        assert parameters == (2,)

    signature_query = connection.fake_cursor.executions[0][0]
    assert "signature_data = ''" in signature_query
    assert "ip_address = NULL" in signature_query

    visitor_query = connection.fake_cursor.executions[1][0]
    assert "first_name = 'Anonymized'" in visitor_query
    assert "last_name = 'Visitor'" in visitor_query
    assert "company = 'Anonymized'" in visitor_query
    assert "email = NULL" in visitor_query
    assert "phone = NULL" in visitor_query
