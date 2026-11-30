<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: architecture_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.6

## Architecture

```text
Windows development:
Visitor kiosk (Vite :5173) ─┐
Host portal (Vite :5174) ───┼─> FastAPI -> services -> repositories -> PostgreSQL
                             ┘

Linux production (Docker Compose):
Visitor kiosk static build ──┐
Host portal static build ───┴─> Nginx ── /api ──> FastAPI ──> PostgreSQL
                                 /       /host-portal/
```

Production Compose services are `postgres`, `visitor-api`, and `nginx`.
Nginx serves the two React builds and reverse proxies `/api/`; PostgreSQL and
FastAPI are not published directly to the host. The production database uses
a separate named volume from the legacy development Compose configuration.

## Components

### Frontends

- **Visitor kiosk** (`apps/visitor-kiosk`): multilingual check-in flow with
  visitor details, host selection, active NDA display and acceptance,
  signature capture, and completion.
- **Host portal** (`apps/host-portal`): reads and displays visitors. Its
  dashboard and visitor-details pages are placeholders.
- **Reception**: no implemented application files are currently present.

### Backend

- FastAPI routes in `backend/api` expose visitor check-in with
  `POST /visits/check-in` and read endpoints `/visitors`, `/visitors/count`,
  `/hosts`, `/visits`, `/nda/active`, and `/signatures`.
- Service and repository layers contain database access logic.
- `/nda/active` accepts the optional `language_code` query parameter and reads
  localized active content from `nda_documents`.
- A completed kiosk registration writes the visitor, visit, and signature
  through one database transaction. A failed write rolls back the transaction
  and the kiosk stays on the signature step.

### Database

PostgreSQL stores hosts, visitors, visits, signatures, notifications, audit
records, and NDA data. Visits retain the legacy `nda_version_id` relation and
also record the exact accepted localized document in `nda_document_id`.
Signatures are stored against the created visit. Database connections use
UTF-8 and visitor data is sent using parameterized SQL.

The legacy development Docker configuration initializes its database from
`infrastructure/postgres/init.sql`. Production creates a clean database and
uses the Alembic revisions in `database/alembic/versions` to create the schema
and seed only the required localized default NDA. It does not seed hosts or
test/development records. Existing development databases and their SQL
migrations remain separate. See the root README for setup steps.

### Tests

Backend integration tests are in `test_automation/backend`; kiosk browser tests
are in `test_automation/visitor-kiosk`. See `docs/testing/test_plan.md` and
`test_automation/README.md`.