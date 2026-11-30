-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: visitors.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE visitors (
    id              UUID PRIMARY KEY,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    company         VARCHAR(255) NOT NULL,
    email           VARCHAR(255),
    phone           VARCHAR(100),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);