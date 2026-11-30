<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: TC-DB-004.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-DB-004

## Title

Seed Data Validation

## Requirement

TR-DB-004

## Automated test

`test_automation/backend/test_seed_data.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_seed_data.py
```

## Purpose

Verify the test database has minimum row counts for the entities used by
integration tests. This test checks row counts only; it does not verify
relationships or data content.

## Preconditions

- Database schema deployed
- Test records loaded

## Validation Rules

The following minimum data shall exist:

- 5 hosts
- 5 visitors
- 5 visits
- 5 signatures

## Expected Result

Each listed table contains at least five rows. Note:
`database/seeds/seed_test_data.sql` inserts hosts, visitors, and visits but
does not create signatures, so additional signature fixtures are required.

## Result

PASS — verified 2026-11-29 against the configured database.