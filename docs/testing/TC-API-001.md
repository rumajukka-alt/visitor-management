<!--
--------------------------------
Visitor Management System
Version 0.1.2
File: TC-API-001.md
Copyright: BigJ @2026
--------------------------------
-->

-->

-->

# TC-API-001

## Title

REST API Validation

## Requirement

TR-API-001

## Automated Test

backend/tests/test_api.py

## Execution

python -m backend.tests.test_api

## Purpose

Verify that all public API endpoints are reachable and return HTTP 200.

## Expected Result

All endpoints respond successfully.

Endpoints:

- /
- /visitors
- /visitors/count
- /hosts
- /visits
- /nda/active
- /signatures

## Result

NOT RUN