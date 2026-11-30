<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: TC-DB-001.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-DB-001

## Title
PostgreSQL connectivity

## Requirement

TR-DB-001

## Automated test

`test_automation/backend/test_db_connection.py`

## Execution

From `test_automation/`:

```powershell
python -m pytest -c pytest.ini backend/test_db_connection.py
```

## Purpose

Verify that the backend can connect to PostgreSQL and read the server version.

## Preconditions

- PostgreSQL is running.
- Repository-root `.env` contains valid database connection settings.

## Procedure

The test opens a connection, executes `SELECT version()`, checks for a
PostgreSQL response, and closes the connection.

## Expected Result

The connection succeeds and the query returns a PostgreSQL version string.

## Result

PASS — verified 2026-11-29 as part of the backend suite.