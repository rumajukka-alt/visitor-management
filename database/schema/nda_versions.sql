-- --------------------------------
-- Visitor Management System
-- Version 0.1.6
-- File: nda_versions.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE nda_versions (
    id                UUID PRIMARY KEY,
    version_number    VARCHAR(20) NOT NULL,
    title             VARCHAR(255) NOT NULL,
    document_text     TEXT NOT NULL,
    effective_from    TIMESTAMPTZ NOT NULL,
    is_active         BOOLEAN NOT NULL DEFAULT FALSE,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);