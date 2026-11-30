<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: TC-DB-002.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-DB-002

## Title

Database schema validation

## Requirement

TR-DB-002

## Automated test

`test_automation/backend/test_schema.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_schema.py
```

## Purpose

Verify required tables exist.

## Expected Tables

- hosts
- visitors
- nda_versions
- nda_documents
- visits
- signatures
- notifications
- audit_log

## Expected Result

All required tables found.

## Result

PASS — verified 2026-11-29. The check requires both the legacy
`nda_versions` table and the localized `nda_documents` table.