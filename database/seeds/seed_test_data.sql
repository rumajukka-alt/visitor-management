-- --------------------------------
-- Visitor Management System
-- Version 0.1.6
-- File: seed_test_data.sql
-- Copyright: BigJ @2026
-- --------------------------------


-- =====================================================
-- TEST HOSTS
-- =====================================================

INSERT INTO hosts
(
    employee_id,
    first_name,
    last_name,
    email
)
VALUES
('EMP001','Jari','Hämäläinen','jari.hamalainen@company.fi'),
('EMP002','Matti','Virtanen','matti.virtanen@company.fi'),
('EMP003','Anna','Korhonen','anna.korhonen@company.fi'),
('EMP004','Pekka','Nieminen','pekka.nieminen@company.fi'),
('EMP005','Laura','Laine','laura.laine@company.fi');

-- =====================================================
-- TEST VISITORS
-- =====================================================

INSERT INTO visitors
(
    first_name,
    last_name,
    company,
    email
)
VALUES
('John','Smith','Bosch','john.smith@bosch.com'),
('Maria','Svensson','Volvo','maria.svensson@volvo.se'),
('Thomas','Mueller','Siemens','thomas.mueller@siemens.de'),
('Steve','Johnson','Intel','steve.johnson@intel.com'),
('Jan','Novak','Skoda','jan.novak@skoda.cz');

-- =====================================================
-- TEST VISITS
-- =====================================================

INSERT INTO visits
(
    visitor_id,
    host_id,
    nda_version_id,
    actual_arrival,
    status
)
SELECT
    v.id,
    h.id,
    n.id,
    NOW(),
    'COMPLETED'
FROM visitors v
JOIN hosts h ON
(
    (v.first_name='John'   AND h.first_name='Jari')
 OR (v.first_name='Maria'  AND h.first_name='Matti')
 OR (v.first_name='Thomas' AND h.first_name='Anna')
 OR (v.first_name='Steve'  AND h.first_name='Pekka')
 OR (v.first_name='Jan'    AND h.first_name='Laura')
)
CROSS JOIN
(
    SELECT id
    FROM nda_versions
    WHERE is_active = TRUE
    LIMIT 1
) n;