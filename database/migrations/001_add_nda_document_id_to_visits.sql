-- --------------------------------
-- Visitor Management System
-- Version 0.1.6
-- File: 001_add_nda_document_id_to_visits.sql
-- Copyright: BigJ @2026
-- --------------------------------

ALTER TABLE visits
ADD COLUMN IF NOT EXISTS nda_document_id UUID;

ALTER TABLE visits
DROP CONSTRAINT IF EXISTS fk_visit_nda_document;

ALTER TABLE visits
ADD CONSTRAINT fk_visit_nda_document
FOREIGN KEY (nda_document_id)
REFERENCES nda_documents(id);