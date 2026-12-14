-- --------------------------------
-- Visitor Management System
-- Version 0.1.7
-- File: 0002_required_nda_seed.sql
-- Copyright: BigJ @2026
-- --------------------------------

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
