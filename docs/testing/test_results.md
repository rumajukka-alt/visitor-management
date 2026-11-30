<!--
--------------------------------
Visitor Management System
Version 0.1.6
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
| Production image build and startup | `docker compose -p visitor-management-v016-validation up -d --build` | PASS — isolated validation project |
| Kiosk and host-portal static routes | HTTP smoke checks through Nginx | PASS |
| FastAPI reverse proxy and localized NDA seed | `GET /api/`, `GET /api/nda/active?language_code=en` | PASS |
| Fresh production database contains no hosts or visitors | `GET /api/hosts`, `GET /api/visitors` | PASS — both empty |

## Notes

The kiosk suite uses mocked host, NDA, and check-in endpoints. The check-in
repository test uses a fake connection and verifies bound parameters for
Unicode fields. The production Compose validation used a separate project and
volume; its containers, volume, and temporary environment files were removed
after the checks. No live visitor check-in or full backend integration suite
was run during this verification.