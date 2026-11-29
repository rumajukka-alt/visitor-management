-- --------------------------------
-- Visitor Management System
-- Version 0.1.4
-- File: NDA.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE nda_documents (
    id UUID PRIMARY KEY,
    version VARCHAR(20) NOT NULL,
    language_code VARCHAR(5) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);