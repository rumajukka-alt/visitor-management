<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: TC-DB-003.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-DB-003

## Title

Direct SQL visitor CRUD

## Requirement

TR-DB-003

## Automated test

`test_automation/backend/test_visitor_crud.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_visitor_crud.py
```

## Purpose

Verify PostgreSQL can insert, read, update, and delete a visitor row. The test
uses direct SQL and rolls back its changes; it does not exercise an application
repository or API write endpoint.

## Expected Result

All four SQL operations succeed and the test data is rolled back.

## Result

PASS — verified 2026-11-29 as part of the backend suite.