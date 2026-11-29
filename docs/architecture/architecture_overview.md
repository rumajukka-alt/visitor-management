<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: architecture_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.4

## Architecture

```text
Visitor kiosk ─┐
               ├─> FastAPI routes -> services -> repositories -> PostgreSQL
Host portal ───┘
```

## Components

### Frontends

- **Visitor kiosk** (`apps/visitor-kiosk`): multilingual check-in flow with
  visitor details, host selection, active NDA display and acceptance,
  signature capture, and completion.
- **Host portal** (`apps/host-portal`): reads and displays visitors. Its
  dashboard and visitor-details pages are placeholders.
- **Reception**: no implemented application files are currently present.

### Backend

- FastAPI routes in `backend/api` expose read-only endpoints:
  `/visitors`, `/visitors/count`, `/hosts`, `/visits`, `/nda/active`, and
  `/signatures`.
- Service and repository layers contain database access logic.
- `/nda/active` accepts the optional `language_code` query parameter and reads
  localized active content from `nda_documents`.

### Database

PostgreSQL stores hosts, visitors, visits, signatures, notifications, audit
records, and NDA data. `nda_versions` remains the referenced agreement table
for visits; the kiosk's localized NDA lookup uses the separate
`nda_documents` table. Kiosk agreement acceptance and signatures are not
persisted to either table.

The Docker initializer currently applies `infrastructure/postgres/init.sql`;
it does not apply `database/schema/NDA.sql` or its seed file. See the root
README for the additional database setup required by the kiosk.

### Tests

Backend integration tests are in `test_automation/backend`; kiosk browser tests
are in `test_automation/visitor-kiosk`. See `docs/testing/test_plan.md` and
`test_automation/README.md`.