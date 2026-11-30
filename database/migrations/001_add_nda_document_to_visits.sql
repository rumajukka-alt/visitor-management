-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: 001_add_nda_document_to_visits.sql
-- Copyright: BigJ @2026
-- --------------------------------

-- Store the exact localized NDA accepted during kiosk check-in.
CREATE TABLE IF NOT EXISTS nda_documents (
    id UUID PRIMARY KEY,
    version VARCHAR(20) NOT NULL,
    language_code VARCHAR(5) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE visits
    ADD COLUMN IF NOT EXISTS nda_document_id UUID;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'fk_visit_nda_document'
    ) THEN
        ALTER TABLE visits
            ADD CONSTRAINT fk_visit_nda_document
            FOREIGN KEY (nda_document_id)
            REFERENCES nda_documents(id);
    END IF;
END
$$;
