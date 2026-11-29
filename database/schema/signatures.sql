-- --------------------------------
-- Visitor Management System
-- Version 0.1.4
-- File: signatures.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE signatures (
    id                  UUID PRIMARY KEY,
    visit_id            UUID NOT NULL UNIQUE,
    signed_at           TIMESTAMPTZ NOT NULL,
    signature_data      TEXT NOT NULL,
    ip_address          VARCHAR(100),
    CONSTRAINT fk_signature_visit
        FOREIGN KEY (visit_id)
        REFERENCES visits(id)
);