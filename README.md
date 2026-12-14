<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: README.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.7

This repository contains a visitor kiosk, a host portal, a FastAPI
backend, and a PostgreSQL database.

## Applications

| Component | Local URL | Current functionality |
|---|---|---|
| Visitor kiosk | <http://localhost:5173> | Multilingual visitor form, host selection, NDA review and acceptance, signature capture, and completion screen |
| Host portal | <http://localhost:5174> | Visitor dashboard, signed-visitor report, and kiosk event log |
| Backend API | <http://localhost:8000/docs> | Visitor check-in and read-only visitor, host, visit, NDA, and signature endpoints |
| PostgreSQL | `localhost:5432` | Visitor-management data |

The kiosk sends the visitor details, accepted localized NDA, and signature to
the backend when the visitor completes registration. The backend stores the
visitor, checked-in visit, and signature together in PostgreSQL.
Expired visitor records are anonymized based on the signature timestamp. The
retention period is configured with `VISITOR_RETENTION_DAYS` (365 days by
default); the API checks for expired records at startup and every 24 hours.

## Local setup

Requirements for local development: Python 3.11+, Node.js/npm, an already
installed or IT-provided PostgreSQL server, and the PostgreSQL `psql`
command-line client (or another SQL client). Container-based setup is not
supported or approved.

1. Create an empty development database and configure `.env` with its
   connection values. Set `VISITOR_RETENTION_DAYS=2` to test anonymization
   after two days; production must use `VISITOR_RETENTION_DAYS=365`. Do not
   use production credentials for development.
2. Install Python and frontend dependencies:

   ```powershell
   python -m pip install -r requirements.txt
   Set-Location apps/visitor-kiosk
   npm install
   Set-Location ../host-portal
   npm install
   Set-Location ../..
   ```

3. Set the database variables in the PowerShell session and create the schema
   with the project's Alembic migrations:

   ```powershell
   $env:DB_HOST = "localhost"
   $env:DB_PORT = "5432"
   $env:DB_NAME = "Visitor_Management"
   $env:DB_USER = "visitor_app"
   $env:DB_PASSWORD = "<development-password>"
   python -m alembic upgrade head
   ```

4. Run `start.bat` from the repository root. It opens the backend and both
   frontend development servers in separate windows. It does not start
   PostgreSQL. Alternatively, start the backend with
   `python -m uvicorn backend.main:app --reload` and run each Vite app from its
   own directory with `npm run dev`.

The kiosk submits completed registrations with `POST /visits/check-in`. See
[the check-in API contract](./docs/api/check-in.md) for its request and
response fields. The backend also provides `GET /`, `/visitors`,
`/visitors/count`, `/hosts`, `/visits`, `/nda/active`, and `/signatures`.
The kiosk retrieves the copyright notice from `GET /copyright`; details are in
[the copyright API documentation](./docs/api/copyright.md).
The host portal can request the detailed signed-visitor report from
`GET /signatures/report` when its signature list is opened. The report includes
the signing date, visitor name and company, host name, and stored signature
image; see [the signatures API](./docs/api/signatures.md). The active NDA
endpoint accepts `language_code` (`fi`, `en`, or `sv`) and defaults to `fi`.
The kiosk sends best-effort `OPEN` and `CLOSE` lifecycle events to
`POST /kiosk/event`, and the host portal lists recent events at `/kiosk-logs`.
See [the kiosk lifecycle logging API](./docs/api/kiosk-lifecycle.md).

## Debian 13 production deployment

The supported deployment is Debian 13 with Nginx, a native systemd-managed
FastAPI service, and the company's existing PostgreSQL server. Docker and
container-based deployments are not allowed or supported. Follow the
[Debian 13 installation guide](./docs/INSTALL.md) and the [IT handover
document](./docs/architecture/IT_HANDOVER.md) to create the IT ZIP, provision
the database, apply migrations, configure HTTPS, and start the service.

The application currently has no authentication. Restrict it to an approved
internal network and do not expose it to the public internet.

## Testing

See [test_automation/README.md](./test_automation/README.md) for backend and
Playwright test setup, prerequisites, and commands. The backend integration
suite requires a running PostgreSQL database, seeded test records, and a
running API for its endpoint checks.

See the [release notes](./docs/architecture/release_notes.md) for version
history and the changes in v0.1.7.