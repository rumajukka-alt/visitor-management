# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: test_api.py
# Copyright: BigJ @2026
# --------------------------------


import os

import pytest
import requests

BASE_URL = os.environ.get("VISITOR_API_BASE_URL", "http://127.0.0.1:8000")
ENDPOINTS = [
    "/",
    "/visitors",
    "/visitors/count",
    "/hosts",
    "/visits",
    "/nda/active",
    "/signatures",
    "/copyright",
    "/signatures/report",
    "/kiosk/events",
]

pytestmark = pytest.mark.integration


@pytest.mark.parametrize("endpoint", ENDPOINTS)
def test_api_endpoint_returns_success(endpoint):
    response = requests.get(f"{BASE_URL}{endpoint}", timeout=5)

    assert response.status_code == 200, (
        f"{endpoint} returned {response.status_code}: {response.text}"
    )