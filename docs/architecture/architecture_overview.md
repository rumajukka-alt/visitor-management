<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: architecture_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.7

## Architecture

```text
Windows development:
Visitor kiosk (Vite :5173) ─┐
Host portal (Vite :5174) ───┼─> FastAPI -> services -> repositories -> PostgreSQL
                             ┘

Debian 13 production:
Visitor kiosk static build ──┐
Host portal static build ───┴─> Nginx ── /api ──> FastAPI ──> PostgreSQL
                                 /       /host-portal/
```

The supported production setup uses native Debian services and the company's
PostgreSQL server. Nginx serves the two React builds and reverse proxies
`/api/`; FastAPI listens only on `127.0.0.1`. Container deployment is not
permitted or supported.

## Components

### Frontends

- **Visitor kiosk** (`apps/visitor-kiosk`): multilingual check-in flow with
  visitor details, host selection, active NDA display and acceptance,
  signature capture, and completion.
- **Host portal** (`apps/host-portal`): displays visitor totals, a signed-
  visitor report, and kiosk lifecycle events.
- **Reception**: no implemented application files are currently present.

### Backend

- FastAPI routes in `backend/api` expose visitor check-in with
  `POST /visits/check-in` and read endpoints `/visitors`, `/visitors/count`,
  `/hosts`, `/visits`, `/nda/active`, and `/signatures`. Additional routes
  provide the signed-visitor report (`/signatures/report`), kiosk copyright
  notice (`/copyright`), and kiosk event logging/listing
  (`/kiosk/event`, `/kiosk/events`).
- Service and repository layers contain database access logic.
- `/nda/active` accepts the optional `language_code` query parameter and reads
  localized active content from `nda_documents`.
- A completed kiosk registration writes the visitor, visit, and signature
  through one database transaction. A failed write rolls back the transaction
  and the kiosk stays on the signature step.
- Expired visitor details and signature data are anonymized according to
  `VISITOR_RETENTION_DAYS` (365 days by default), based on the signature
  timestamp. The retention job runs at startup and every 24 hours.

### Database

PostgreSQL stores hosts, visitors, visits, signatures, notifications, audit
records, and NDA data. Visits retain the legacy `nda_version_id` relation and
also record the exact accepted localized document in `nda_document_id`.
Signatures are stored against the created visit. Database connections use
UTF-8 and visitor data is sent using parameterized SQL.

The DBA provisions the production database and application role. Alembic
revisions in `database/alembic/versions` create the schema and seed the
localized example NDA. They do not seed hosts or test/development records.
See the [installation guide](../INSTALL.md) for setup steps.

### Tests

Backend integration tests are in `test_automation/backend`; kiosk browser tests
are in `test_automation/visitor-kiosk`. See `docs/testing/test_plan.md` and
`test_automation/README.md`.