<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: README.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.5

This repository contains a visitor kiosk, a basic host portal, a FastAPI
backend, and a PostgreSQL database.

## Applications

| Component | Local URL | Current functionality |
|---|---|---|
| Visitor kiosk | <http://localhost:5173> | Multilingual visitor form, host selection, NDA review and acceptance, signature capture, and completion screen |
| Host portal | <http://localhost:5174> | Basic visitor list; dashboard and visitor details are placeholders |
| Backend API | <http://localhost:8000/docs> | Visitor check-in and read-only visitor, host, visit, NDA, and signature endpoints |
| PostgreSQL | `localhost:5432` | Visitor-management data |

The kiosk sends the visitor details, accepted localized NDA, and signature to
the backend when the visitor completes registration. The backend stores the
visitor, checked-in visit, and signature together in PostgreSQL.

## Local setup

Requirements: Python 3.11+, Node.js/npm, PostgreSQL (or Docker Desktop), and
the PostgreSQL `psql` command-line client (or another SQL client).

1. Copy `.env.example` to `.env` and set the database connection values. The
   example values match the development credentials in `docker-compose.yml`.
2. Start PostgreSQL, for example with `docker compose up -d postgres`.
3. Install Python and frontend dependencies:

   ```powershell
   python -m pip install -r requirements.txt
   Set-Location apps/visitor-kiosk
   npm install
   Set-Location ../host-portal
   npm install
   Set-Location ../..
   ```

4. For an existing database, make sure the localized NDA table and documents
   are installed. If they are not, apply the schema and seed once; then apply
   the migration that links accepted NDA documents to visits:

   ```powershell
   psql -h localhost -U postgres -d Visitor_Management -f database/migrations/001_add_nda_document_to_visits.sql
   ```

   If the localized table/documents are missing, run
   `database/schema/NDA.sql` and `database/seeds/NDA_default.sql` before the
   migration. New Docker databases create the localized NDA schema, seeds, and
   UTF-8 encoding automatically. PostgreSQL initialization only runs when it
   creates a new data volume; do not remove an existing volume to apply this
   update.

5. Run `start.bat` from the repository root. It opens the backend and both
   frontend development servers in separate windows. It does not start
   PostgreSQL. Alternatively, start the backend with
   `python -m uvicorn backend.main:app --reload` and run each Vite app from its
   own directory with `npm run dev`.

The kiosk submits completed registrations with `POST /visits/check-in`. See
[the check-in API contract](./docs/api/check-in.md) for its request and
response fields. The backend also provides `GET /`, `/visitors`,
`/visitors/count`, `/hosts`, `/visits`, `/nda/active`, and `/signatures`. The
active NDA endpoint accepts `language_code` (`fi`, `en`, or `sv`) and defaults
to `fi`.

## Testing

See [test_automation/README.md](./test_automation/README.md) for backend and
Playwright test setup, prerequisites, and commands. The backend integration
suite requires a running PostgreSQL database, seeded test records, and a
running API for its endpoint checks.