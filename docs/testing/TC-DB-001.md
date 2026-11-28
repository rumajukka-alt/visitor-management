<!--
--------------------------------
Visitor Management System
Version 0.1.1
File: TC-DB-001.md
Copyright: BigJ @2026
--------------------------------
-->

-->

-->

# TC-DB-001

## Title

Database Connectivity Test

## Requirement

TR-DB-001

## Automated Test

backend/tests/test_db_connection.py

## Execution

python -m backend.tests.test_db_connection

## Purpose

Verify that PostgreSQL database can be reached.

## Preconditions

- PostgreSQL running
- .env configured

## Procedure

1. Open database connection.
2. Execute SELECT version().
3. Verify response.

## Expected Result

Connection established successfully.

## Result

PASS