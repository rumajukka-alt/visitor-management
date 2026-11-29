<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: test_results.md
Copyright: BigJ @2026
--------------------------------
-->

# Test Results

Last verified: 2026-11-29

| Suite | Command / automation | Result |
|---|---|---|
| Backend integration suite | `python -m pytest -c pytest.ini backend` from `test_automation/` | PASS — 14 passed |
| Visitor kiosk Playwright suite | `npm run test:kiosk` from `test_automation/` | PASS — 3 passed |

## Notes

The backend suite was run with PostgreSQL available and the API running at
`127.0.0.1:8000`. The kiosk suite used mocked host and NDA responses and did
not require the live backend.

The full backend suite includes seven live HTTP checks; those checks fail if
the API is not running. The kiosk registration and signature are held in
browser `sessionStorage`; backend persistence and host notification are not
implemented or tested by these suites.
