<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: TC-SVC-001.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-SVC-001

## Title

Service Layer Validation

## Requirement

TR-VIS-002, TR-NDA-001

## Automated test

`test_automation/backend/test_services.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_services.py
```

## Purpose

Verify service methods can read the visitor, host, visit, signature, and active
NDA data through their repositories.

## Expected Result

Service counts match repository counts, and an active NDA is returned.

## Result

PASS — verified 2026-11-29 as part of the backend suite.