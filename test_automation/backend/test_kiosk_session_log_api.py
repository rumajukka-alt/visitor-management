# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_kiosk_session_log_api.py
# Copyright: BigJ @2026
# --------------------------------

from fastapi.testclient import TestClient

from backend.api import kiosk_session_log
from backend.main import app


def test_json_event_records_event_and_client_ip(monkeypatch):
    recorded = []
    monkeypatch.setattr(
        kiosk_session_log.service,
        "create_event",
        lambda **event: recorded.append(event),
    )

    response = TestClient(app).post(
        "/kiosk/event",
        json={
            "event_type": "OPEN",
            "device_identifier": "kiosk-123",
            "user_agent": "Tablet browser",
        },
        headers={"x-real-ip": "192.0.2.10"},
    )

    assert response.status_code == 202
    assert response.json() == {"status": "recorded"}
    assert recorded == [
        {
            "event_type": "OPEN",
            "device_identifier": "kiosk-123",
            "user_agent": "Tablet browser",
            "ip_address": "192.0.2.10",
        }
    ]


def test_beacon_text_payload_is_accepted(monkeypatch):
    recorded = []
    monkeypatch.setattr(
        kiosk_session_log.service,
        "create_event",
        lambda **event: recorded.append(event),
    )

    response = TestClient(app).post(
        "/kiosk/event",
        content='{"event_type":"CLOSE","device_identifier":"kiosk-123","user_agent":"Tablet browser"}',
        headers={"content-type": "text/plain"},
    )

    assert response.status_code == 202
    assert recorded[0]["event_type"] == "CLOSE"
    assert recorded[0]["device_identifier"] == "kiosk-123"


def test_invalid_event_type_is_rejected(monkeypatch):
    recorded = []
    monkeypatch.setattr(
        kiosk_session_log.service,
        "create_event",
        lambda **event: recorded.append(event),
    )

    response = TestClient(app).post(
        "/kiosk/event",
        json={
            "event_type": "RELOAD",
            "device_identifier": "kiosk-123",
            "user_agent": "Tablet browser",
        },
    )

    assert response.status_code == 422
    assert recorded == []