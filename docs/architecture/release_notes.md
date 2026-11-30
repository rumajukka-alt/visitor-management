<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: release_notes.md
Copyright: BigJ @2026
--------------------------------
-->

# Release Notes

## v0.1.6 — Linux production deployment

### Deployment

- Added a default Docker Compose production stack with `postgres`,
  `visitor-api`, and `nginx`.
- Nginx serves the production builds of the visitor kiosk and host portal, and
  reverse proxies `/api/` to FastAPI. Vite development servers are not used in
  production.
- Added a dedicated production PostgreSQL volume and separate PostgreSQL
  administrator and application database credentials.
- Added Alembic migrations for the clean initial schema and required localized
  default NDA seed. Production starts without development/test records or
  hosts; administrators must add the production host roster.
- Kept the legacy Windows development Compose configuration and startup
  workflow available.

### Verification

- Both React production builds completed.
- The production images built and the isolated Compose stack started with
  PostgreSQL and API healthy.
- Smoke checks passed for kiosk static content, the host-portal SPA route,
  `/api/` proxying, the localized NDA endpoint, and empty fresh host/visitor
  tables.
- The isolated validation stack and its temporary database volume were
  removed after testing. Full backend integration tests and a live visitor
  check-in were not part of this verification.

### Deployment notes

- Create `.env.production` and `.env.production.api` from their example files
  and set strong credentials before running `docker compose up -d`.
- Replace the placeholder NDA and load production hosts before real use.
- The stack currently serves HTTP only and has no authentication; restrict it
  to a trusted network until TLS and authentication are configured.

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
