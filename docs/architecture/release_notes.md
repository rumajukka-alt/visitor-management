<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: release_notes.md
Copyright: BigJ @2026
--------------------------------
-->

# Release Notes

## v0.1.4 — Current implementation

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

### Known limitations

- Visitor and signature submissions from the kiosk are not sent to or stored by
  the backend. The kiosk uses browser `sessionStorage`.
- There are no write endpoints or authentication.
- The host-portal dashboard and visitor-details pages are placeholders.
- The Docker database initializer does not apply the localized
  `nda_documents` schema or seed.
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
