-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: audit_log.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE audit_log (
    id                  UUID PRIMARY KEY,
    entity_name         VARCHAR(100) NOT NULL,
    entity_id           UUID NOT NULL,
    action              VARCHAR(50) NOT NULL,
    changed_by          VARCHAR(255),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);