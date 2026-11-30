-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: init.sql
-- Copyright: BigJ @2026
-- --------------------------------


-- =====================================================
-- Visitor Management System
-- Initial Database Schema
-- PostgreSQL
-- Version: 0.0.0
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- HOSTS
-- =====================================================

CREATE TABLE hosts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_id VARCHAR(50),

    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(255) NOT NULL UNIQUE,

    active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- VISITORS
-- =====================================================

CREATE TABLE visitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,

    company VARCHAR(255) NOT NULL,

    email VARCHAR(255),
    phone VARCHAR(100),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- NDA VERSIONS
-- =====================================================

CREATE TABLE nda_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    version_number VARCHAR(20) NOT NULL,

    title VARCHAR(255) NOT NULL,

    document_text TEXT NOT NULL,

    effective_from TIMESTAMPTZ NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- LOCALIZED NDA DOCUMENTS
-- =====================================================

CREATE TABLE nda_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    version VARCHAR(20) NOT NULL,
    language_code VARCHAR(5) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- VISITS
-- =====================================================

CREATE TABLE visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    visitor_id UUID NOT NULL,
    host_id UUID NOT NULL,
    nda_version_id UUID NOT NULL,
    nda_document_id UUID,

    planned_arrival TIMESTAMPTZ,
    actual_arrival TIMESTAMPTZ,

    checked_out_at TIMESTAMPTZ,

    status VARCHAR(30) NOT NULL DEFAULT 'EXPECTED',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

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

-- =====================================================
-- SIGNATURES
-- =====================================================

CREATE TABLE signatures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    visit_id UUID NOT NULL UNIQUE,

    signed_at TIMESTAMPTZ NOT NULL,

    signature_data TEXT NOT NULL,

    ip_address VARCHAR(100),

    CONSTRAINT fk_signature_visit
        FOREIGN KEY (visit_id)
        REFERENCES visits(id)
        ON DELETE CASCADE
);

-- =====================================================
-- NOTIFICATIONS
-- =====================================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    visit_id UUID NOT NULL,

    notification_type VARCHAR(50) NOT NULL,

    recipient VARCHAR(255),

    sent_at TIMESTAMPTZ,

    success BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT fk_notification_visit
        FOREIGN KEY (visit_id)
        REFERENCES visits(id)
        ON DELETE CASCADE
);

-- =====================================================
-- AUDIT LOG
-- =====================================================

CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    entity_name VARCHAR(100) NOT NULL,
    entity_id UUID NOT NULL,

    action VARCHAR(50) NOT NULL,

    changed_by VARCHAR(255),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_visitors_email
    ON visitors(email);

CREATE INDEX idx_hosts_email
    ON hosts(email);

CREATE INDEX idx_visits_status
    ON visits(status);

CREATE INDEX idx_visits_host
    ON visits(host_id);

CREATE INDEX idx_visits_visitor
    ON visits(visitor_id);

CREATE INDEX idx_visits_arrival
    ON visits(actual_arrival);

CREATE INDEX idx_audit_entity
    ON audit_log(entity_name, entity_id);

-- =====================================================
-- DEFAULT NDA
-- =====================================================

INSERT INTO nda_versions (
    version_number,
    title,
    document_text,
    effective_from,
    is_active
)
VALUES (
    '1.0',
    'Default NDA',
    'Default NDA text. Replace with company NDA before production use.',
    NOW(),
    TRUE
);

INSERT INTO nda_documents (version, language_code, title, content)
VALUES
    (
        '1.0',
        'fi',
        'Vierailijan salassapitosopimus',
        'Vierailun aikana saatu tieto on luottamuksellista. Vierailija sitoutuu olemaan jakamatta tai käyttämättä vierailun aikana saamaansa tietoa ilman yrityksen kirjallista lupaa. Salassapitovelvollisuus on voimassa kaksi vuotta vierailusta.'
    ),
    (
        '1.0',
        'en',
        'Visitor Non-Disclosure Agreement',
        'All information obtained during the visit is confidential. The visitor agrees not to disclose or use any information obtained during the visit without prior written permission from the company. This obligation remains valid for two years after the visit.'
    ),
    (
        '1.0',
        'sv',
        'Sekretessavtal för besökare',
        'All information som erhålls under besöket är konfidentiell. Besökaren förbinder sig att inte sprida eller använda information som erhållits under besöket utan företagets skriftliga tillstånd. Sekretessskyldigheten gäller i två år efter besöket.'
    );