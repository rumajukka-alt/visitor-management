<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: release_notes.md
Copyright: BigJ @2026
--------------------------------
-->

# Release Notes

## v0.1.5 — PostgreSQL visitor check-in

### Available functionality

- The kiosk submits visitor details, the accepted localized NDA, and signature
  to `POST /visits/check-in`.
- Visitor, visit, and signature rows are saved in one PostgreSQL transaction;
  failed writes leave the kiosk on the signature step so the visitor can retry.
- The visit stores the exact accepted NDA document.
- PostgreSQL connections use UTF-8 and SQL inserts use bound parameters,
  supporting Finnish and other non-ASCII names.
- New Docker databases initialize localized Finnish, English, and Swedish NDA
  documents. Existing databases must apply
  `database/migrations/001_add_nda_document_to_visits.sql`.

### API

- `POST /visits/check-in` — see [the API contract](../api/check-in.md).

## v0.1.4 — Previous release

### Available functionality

- Multilingual visitor kiosk flow in Finnish, English, and Swedish.
- Host lookup, localized active NDA lookup, NDA acceptance, signature capture,
  and a completion screen.
- Basic host-portal visitor list.
- FastAPI read-only endpoints for visitors, visitor count, hosts, visits,
  active NDA, and signatures.
- Backend/database integration tests and kiosk Playwright tests.

### API

- `GET /`
- `GET /visitors`
- `GET /visitors/count`
- `GET /hosts`
- `GET /visits`
- `GET /nda/active?language_code=fi` (`language_code` defaults to `fi`; kiosk
  data includes `fi`, `en`, and `sv`)
- `GET /signatures`

### Limitations at that release

- Visitor and signature submissions from the kiosk are not sent to or stored by
  the backend (fixed in v0.1.5).
- There are no write endpoints or authentication.
- The host-portal dashboard and visitor-details pages are placeholders.
- The Docker database initializer did not apply the localized `nda_documents`
  schema or seed (fixed for newly created databases in v0.1.5).
- The test-data seed script does not add the signature rows required by the
  seed-data integration test.

## v0.1.0

### Initial implementation

- PostgreSQL schema
- Seed data
- Repository layer
- Service layer
- FastAPI REST API
- Swagger documentation
- Automated tests
- React Visitor Kiosk project
- React Router integration
