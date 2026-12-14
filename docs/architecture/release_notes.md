<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: release_notes.md
Copyright: BigJ @2026
--------------------------------
-->

# Release Notes

## v0.1.7 — Debian 13 deployment, privacy, and kiosk improvements

### Deployment

- Replaced the unsupported container deployment instructions with a supported
  Debian 13 installation using Nginx, a systemd-managed FastAPI service, and
  the company's PostgreSQL server. See the [installation guide](../INSTALL.md)
  and [IT handover](IT_HANDOVER.md).
- Added migrations for the configurable kiosk copyright notice and kiosk
  lifecycle event log.

### Kiosk and host portal

- Added kiosk lifecycle event recording (`OPEN` and `CLOSE`) and a host-portal
  page for reviewing recent events. Logging is best effort and does not block
  visitor check-in.
- Added a signed-visitor report to the host portal, including the signing
  timestamp and stored signature; anonymized signatures are identified in the
  report.
- Added a configurable retention period with `VISITOR_RETENTION_DAYS`
  (365 days by default). Visitor identifying details, contact information,
  signature data, and signature IP address are anonymized after that period,
  measured from the signature timestamp. The job runs at startup and every
  24 hours.
- The kiosk loads its copyright notice from `GET /copyright`.
- Improved the on-screen keyboard with Nordic letters, Caps Lock, and a
  number/symbol layout. Successful check-ins now return to the welcome screen
  after a seven-second completion period.

### Validation and deployment notes

- The visitor-kiosk production build and targeted Playwright tests for
  successful check-in and return to the welcome screen passed.
- The application has no authentication or authorization. Restrict it to an
  approved internal network and do not expose it to the public internet.
- Replace the example NDA content and load the production host roster before
  accepting real registrations.

> Historiallinen julkaisutieto. v0.1.6:n konttikokeilu ei ole hyväksytty tai
> tuettu käyttöönottotapa. Tuotantoon hyväksytty ratkaisu on Debian 13:n
> natiivi palveluasennus; katso [asennusohje](../INSTALL.md).

## v0.1.6 — historical deployment experiment (not approved)

### Deployment

- Prototyped a container-based deployment. This experiment is not approved
  for use and is not included in the supported installation package.
- The supported deployment now uses native Debian services and the company's
  PostgreSQL server; see the Debian 13 installation guide.
- Added Alembic migrations for the clean initial schema and required localized
  default NDA seed. Production starts without development/test records or
  hosts; administrators must add the production host roster.

### Verification

- Both React production builds completed.
- The isolated deployment experiment was smoke-tested. This historical result
  does not indicate that the experiment is approved for deployment.

### Deployment notes

- Replace the placeholder NDA and load production hosts before real use.

## v0.1.5 — PostgreSQL visitor check-in

### Available functionality

- The kiosk submits visitor details, the accepted localized NDA, and signature
  to `POST /visits/check-in`.
- Visitor, visit, and signature rows are saved in one PostgreSQL transaction;
  failed writes leave the kiosk on the signature step so the visitor can retry.
- The visit stores the exact accepted NDA document.
- PostgreSQL connections use UTF-8 and SQL inserts use bound parameters,
  supporting Finnish and other non-ASCII names.
- Historical deployment experiments initialized localized Finnish, English,
  and Swedish NDA documents. The supported installation uses Alembic
  migrations to set up the database.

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
- An earlier database initializer did not apply the localized
  `nda_documents` schema or seed (fixed in v0.1.5).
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
