<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: TC-REP-001.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-REP-001

## Title

Repository integration checks

## Requirement

TR-DB-001, TR-DB-002, TR-NDA-001, TR-VIS-002

## Automated test

`test_automation/backend/test_repositories.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_repositories.py
```

## Purpose

Verify the visitor, host, visit, signature, and NDA repositories can access
their configured data. The test checks repository counts against returned
lists where supported and checks that an active NDA exists.

## Expected Result

- Repository queries succeed.
- Counts match list lengths where the test compares them.
- An NDA row exists and an active NDA can be read.

## Result

PASS — verified 2026-11-29 as part of the backend suite.