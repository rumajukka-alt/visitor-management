-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: hosts.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE hosts (
    id              UUID PRIMARY KEY,
    employee_id     VARCHAR(50),
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    active          BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);