# --------------------------------
# Visitor Management System
# Version 0.1.5
# File: test_visitor_check_in.py
# Copyright: BigJ @2026
# --------------------------------

from uuid import UUID

from packages.database import visit_repository


class FakeCursor:
    def __init__(self):
        self.statements = []
        self.result = None

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def execute(self, query, params=None):
        self.statements.append((query, params))
        if "FROM hosts" in query:
            self.result = ("host-id",)
        elif "FROM nda_documents" in query:
            self.result = ("nda-document-id",)
        elif "FROM nda_versions" in query:
            self.result = ("nda-version-id",)

    def fetchone(self):
        return self.result


class FakeConnection:
    def __init__(self):
        self.fake_cursor = FakeCursor()
        self.closed = False

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def cursor(self):
        return self.fake_cursor

    def close(self):
        self.closed = True


def test_check_in_saves_unicode_names_as_sql_parameters(monkeypatch):
    connection = FakeConnection()
    monkeypatch.setattr(visit_repository, "get_connection", lambda: connection)

    result = visit_repository.VisitRepository().create_check_in(
        first_name="Äino",
        last_name="Örn",
        company="Ångström Oy",
        email="aino@example.test",
        phone=None,
        host_id=UUID("00000000-0000-0000-0000-000000000001"),
        nda_document_id=UUID("00000000-0000-0000-0000-000000000002"),
        signature_data="data:image/png;base64,abc",
    )

    insert = next(
        (query, params)
        for query, params in connection.fake_cursor.statements
        if "INSERT INTO visitors" in query
    )
    assert "%s" in insert[0]
    assert insert[1][1:5] == ("Äino", "Örn", "Ångström Oy", "aino@example.test")
    assert result["visitor_id"]
    assert result["visit_id"]
    assert connection.closed
