<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: architecture_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.5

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

New Docker databases initialize localized Finnish, English, and Swedish NDA
documents and UTF-8 encoding. Existing databases must have the localized NDA
schema and seed, then apply
`database/migrations/001_add_nda_document_to_visits.sql`. See the root README
for the exact setup steps.

### Tests

Backend integration tests are in `test_automation/backend`; kiosk browser tests
are in `test_automation/visitor-kiosk`. See `docs/testing/test_plan.md` and
`test_automation/README.md`.