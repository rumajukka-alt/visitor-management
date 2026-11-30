<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: test_plan.md
Copyright: BigJ @2026
--------------------------------
-->

# Test Plan

Version: 0.1.5

## Test organization

Automated tests are in `test_automation/`:

- `backend/` contains PostgreSQL integration checks, repository/service checks,
  and live HTTP endpoint checks.
- `visitor-kiosk/` contains Playwright end-to-end tests with mocked APIs.
- `pytest.ini`, `package.json`, and `README.md` in that directory define test
  configuration, commands, and prerequisites.

Case descriptions are in `docs/testing/`.

## Automated coverage

| Test Case | Automation |
|---|---|
| TC-DB-001 – DB connection | `test_automation/backend/test_db_connection.py` |
| TC-DB-002 – DB schema | `test_automation/backend/test_schema.py` |
| TC-DB-003 – Direct SQL visitor CRUD | `test_automation/backend/test_visitor_crud.py` |
| TC-DB-004 – Seed data counts | `test_automation/backend/test_seed_data.py` |
| TC-API-002 – Check-in submission and persistence | `test_automation/backend/test_visitor_check_in.py`, `test_automation/visitor-kiosk/kiosk.spec.js` |
| TC-REP-001 – Repository checks | `test_automation/backend/test_repositories.py` |
| TC-SVC-001 – Service checks | `test_automation/backend/test_services.py` |
| TC-API-001 – API endpoints | `test_automation/backend/test_api.py` |
| TC-KIOSK-001 – Visitor kiosk flow | `test_automation/visitor-kiosk/kiosk.spec.js` |

## Scope

- PostgreSQL connectivity, required tables, direct SQL visitor CRUD, and
  minimum test-data counts
- Repository and service reads, plus HTTP 200 checks for seven GET API URLs
- Check-in repository SQL parameterization for Unicode names and the kiosk's
  mocked check-in request and failure behavior
- Kiosk visitor details, host selection, NDA acceptance, signature validation,
  completion, and host/check-in API failure cases
- Redirects that prevent opening the signature screen without registration or
  NDA acceptance

## Test levels

- Integration: backend/database and live API tests. API tests require a
  running backend; database tests require PostgreSQL and suitable test data.
- End-to-end: Playwright tests against the kiosk with mocked host, NDA, and
  check-in responses.

## Test environment

- PostgreSQL, database fixtures, and a backend API at `127.0.0.1:8000` are
  required for the full backend suite.
- Chromium is required for `test:kiosk`.
- Kiosk tests mock host, NDA, and check-in responses; they do not require the
  live backend or database.
- See `test_automation/README.md` for setup commands and current limitations of
  the SQL seed script.