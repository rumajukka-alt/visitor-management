<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: README.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.4

This repository contains a visitor kiosk, a basic host portal, a FastAPI
backend, and a PostgreSQL database.

## Applications

| Component | Local URL | Current functionality |
|---|---|---|
| Visitor kiosk | <http://localhost:5173> | Multilingual visitor form, host selection, NDA review and acceptance, signature capture, and completion screen |
| Host portal | <http://localhost:5174> | Basic visitor list; dashboard and visitor details are placeholders |
| Backend API | <http://localhost:8000/docs> | Read-only visitor, host, visit, NDA, and signature endpoints |
| PostgreSQL | `localhost:5432` | Visitor-management data |

The kiosk stores visitor details, NDA acceptance, and the signature image in
browser `sessionStorage`. It does not submit registrations or signatures to the
backend. The host portal reads the visitor list from the API.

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

4. Apply the localized NDA schema and seed. The current Docker PostgreSQL
   initializer creates the legacy `nda_versions` table but does not apply the
   localized `nda_documents` schema required by the kiosk:

   ```powershell
   psql -h localhost -U postgres -d Visitor_Management -f database/schema/NDA.sql
   psql -h localhost -U postgres -d Visitor_Management -f database/seeds/NDA_default.sql
   ```

   The Docker initializer runs only when PostgreSQL creates a new data volume.
   For an existing database, apply the SQL files explicitly as above.

5. Run `start.bat` from the repository root. It opens the backend and both
   frontend development servers in separate windows. It does not start
   PostgreSQL. Alternatively, start the backend with
   `python -m uvicorn backend.main:app --reload` and run each Vite app from its
   own directory with `npm run dev`.

All API routes are currently `GET` routes: `/`, `/visitors`,
`/visitors/count`, `/hosts`, `/visits`, `/nda/active`, and `/signatures`. The
active NDA endpoint accepts `language_code` (`fi`, `en`, or `sv`) and defaults
to `fi`.

## Testing

See [test_automation/README.md](./test_automation/README.md) for backend and
Playwright test setup, prerequisites, and commands. The backend integration
suite requires a running PostgreSQL database, seeded test records, and a
running API for its endpoint checks.