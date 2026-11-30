<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: test_results.md
Copyright: BigJ @2026
--------------------------------
-->

# Test Results

Last verified: 2026-11-30

| Check | Command / automation | Result |
|---|---|---|
| Check-in repository unit test | `python -m pytest -q test_automation/backend/test_visitor_check_in.py` | PASS — 1 passed |
| Visitor kiosk Playwright suite | `npm run test:kiosk` from `test_automation/` | PASS — 4 passed |
| Visitor kiosk production build | `npm run build` from `apps/visitor-kiosk/` | PASS |
| Host portal production build | `npm run build` from `apps/host-portal/` | PASS |
| Docker Compose configuration | `docker compose config -q` | PASS |

## Notes

The kiosk suite uses mocked host, NDA, and check-in endpoints. The check-in
repository test uses a fake connection and verifies bound parameters for
Unicode fields. A live PostgreSQL write and the full backend integration suite
were not run during this verification.