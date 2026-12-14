-- --------------------------------
-- Visitor Management System
-- File: kiosk_session_log.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE IF NOT EXISTS kiosk_session_log (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type          VARCHAR(20) NOT NULL
                            CHECK (event_type IN ('OPEN', 'CLOSE')),
    device_identifier   VARCHAR(255) NOT NULL,
    user_agent          TEXT NOT NULL DEFAULT '',
    ip_address          VARCHAR(100),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kiosk_session_log_created_at
    ON kiosk_session_log (created_at DESC);
