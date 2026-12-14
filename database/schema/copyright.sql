-- --------------------------------
-- Visitor Management System
-- File: copyright.sql
-- Copyright: BigJ @2026
-- --------------------------------

CREATE TABLE copyright_info (
    id          SMALLINT PRIMARY KEY CHECK (id = 1),
    copyright   VARCHAR(255) NOT NULL,
    year        SMALLINT NOT NULL CHECK (year BETWEEN 1900 AND 9999),
    status      VARCHAR(100) NOT NULL
);

INSERT INTO copyright_info (id, copyright, year, status)
VALUES (1, 'BigJ', 2026, 'Confidential')
ON CONFLICT (id) DO UPDATE
SET copyright = EXCLUDED.copyright,
    year = EXCLUDED.year,
    status = EXCLUDED.status;