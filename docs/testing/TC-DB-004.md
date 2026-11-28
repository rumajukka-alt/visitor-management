<!--
--------------------------------
Visitor Management System
Version 0.1.2
File: TC-DB-004.md
Copyright: BigJ @2026
--------------------------------
-->

-->

-->

# TC-DB-004

## Title

Seed Data Validation

## Requirement

TR-DB-003

## Automated Test

backend/tests/test_seed_data.py

## Execution

python -m backend.tests.test_seed_data

## Purpose

Verify that the test database contains the required seed data for
integration, system, and user interface testing.

Verify that all mandatory business entities have been successfully
created and linked together.

## Preconditions

- Database schema deployed
- Seed script executed successfully
- Active NDA version exists

## Validation Rules

The following minimum data shall exist:

- 5 hosts
- 5 visitors
- 5 visits
- 5 signatures

## Expected Result

All required seed records exist in the database.

Expected output:

```text
[PASS] hosts: 5
[PASS] visitors: 5
[PASS] visits: 5
[PASS] signatures: 5

TC-DB-004 PASS