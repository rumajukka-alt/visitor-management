<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: TC-API-001.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-API-001

## Title

REST API GET endpoint validation

## Requirement

TR-API-001

## Automated test

`test_automation/backend/test_api.py`

## Execution

From `test_automation/` with the backend running:

```powershell
python -m pytest -c pytest.ini backend/test_api.py
```

## Purpose

Verify that each listed GET URL is reachable and returns HTTP 200. This is a
live HTTP check and does not start the backend itself. It does not exercise the
check-in write endpoint; see [TC-API-002](./TC-API-002.md).

## Expected Result

All endpoints respond successfully.

Endpoints:

- /
- /visitors
- /visitors/count
- /hosts
- /visits
- /nda/active
- /signatures

The NDA query parameter is optional; the application defaults to Finnish.
This test checks the default request only, not the language variants.

## Preconditions

- PostgreSQL is running and seeded
- Backend API is available at `VISITOR_API_BASE_URL` or `http://127.0.0.1:8000`

## Result

PASS — all seven URLs returned HTTP 200 on 2026-11-29 with the API running.