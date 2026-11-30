-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: visits.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE visits (
    id                  UUID PRIMARY KEY,
    visitor_id          UUID NOT NULL,
    host_id             UUID NOT NULL,
    nda_version_id      UUID NOT NULL,
    nda_document_id     UUID,
    planned_arrival     TIMESTAMPTZ,
    actual_arrival      TIMESTAMPTZ,
    checked_out_at      TIMESTAMPTZ,
    status              VARCHAR(30) NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_visit_visitor
        FOREIGN KEY (visitor_id)
        REFERENCES visitors(id),

    CONSTRAINT fk_visit_host
        FOREIGN KEY (host_id)
        REFERENCES hosts(id),

    CONSTRAINT fk_visit_nda
        FOREIGN KEY (nda_version_id)
        REFERENCES nda_versions(id),

    CONSTRAINT fk_visit_nda_document
        FOREIGN KEY (nda_document_id)
        REFERENCES nda_documents(id)
);