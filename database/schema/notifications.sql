-- --------------------------------
-- Visitor Management System
-- Version 0.1.5
-- File: notifications.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE notifications (
    id                  UUID PRIMARY KEY,
    visit_id            UUID NOT NULL,
    notification_type   VARCHAR(50) NOT NULL,
    recipient           VARCHAR(255),
    sent_at             TIMESTAMPTZ,
    success             BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_notification_visit
        FOREIGN KEY (visit_id)
        REFERENCES visits(id)
);