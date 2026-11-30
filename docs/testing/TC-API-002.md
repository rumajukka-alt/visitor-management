<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: TC-API-002.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-API-002

## Title

Visitor check-in submission and persistence path

## Automated tests

- `test_automation/backend/test_visitor_check_in.py`
- `test_automation/visitor-kiosk/kiosk.spec.js`

## Execution

From the repository root:

```powershell
python -m pytest -q test_automation/backend/test_visitor_check_in.py
Set-Location test_automation
npm run test:kiosk
```

## Purpose and expected result

- Verify Finnish and other non-ASCII visitor data is passed to the visitor
  insert as bound SQL parameters.
- Verify the kiosk submits the visitor, host, accepted NDA ID, and signature
  after a drawn signature is provided.
- Verify a failed check-in leaves the visitor on the signature screen and
  shows a retry message.

## Limitations

The repository test uses a fake database connection, and the kiosk test mocks
the HTTP endpoint. These tests do not verify a write against a live PostgreSQL
instance; use the backend integration environment for that check.

## Result

PASS — repository test passed and all four kiosk tests passed on 2026-11-30.
