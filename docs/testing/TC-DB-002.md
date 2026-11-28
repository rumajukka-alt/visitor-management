<!--
--------------------------------
Visitor Management System
Version 0.1.1
File: TC-DB-002.md
Copyright: BigJ @2026
--------------------------------
-->

-->

-->

# TC-DB-002

## Title

Schema Validation

## Requirement

TR-DB-002

## Automated Test

backend/tests/test_schema.py

## Execution

python -m backend.tests.test_schema

## Purpose

Verify required tables exist.

## Expected Tables

- hosts
- visitors
- nda_versions
- visits
- signatures
- notifications
- audit_log

## Expected Result

All required tables found.

## Result

PASS