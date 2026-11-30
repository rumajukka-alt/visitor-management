<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: system_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.6

## Architecture

The visitor kiosk and basic host portal are React/Vite applications. They
consume the FastAPI backend, which uses service and repository layers to access
PostgreSQL. The kiosk submits completed check-ins to `POST /visits/check-in`.

## Components

- **Visitor kiosk**: registration screens, including NDA acceptance and
  signature capture; successful check-ins are persisted through the backend.
- **Host portal**: visitor list is connected to the API; dashboard and detail
  screens are placeholders.
- **Reception app**: planned; no application files are present.
- **Backend**: check-in write endpoint plus read endpoints for visitors,
  hosts, visits, NDA, and signatures.
- **Database**: PostgreSQL. The visit records both the legacy NDA version and
  the localized document accepted by the visitor; the signature is linked to
  the visit.

The kiosk keeps temporary form state in browser session storage. On completion,
visitor, visit, and signature records are written atomically to PostgreSQL.
Existing databases need the migration described in the root README. See
`architecture_overview.md` for the layer diagram and database initialization
notes.

## Production deployment

On Linux, Docker Compose runs PostgreSQL, the FastAPI `visitor-api`, and Nginx.
Nginx serves the kiosk at `/`, the host portal at `/host-portal/`, and proxies
`/api/` to FastAPI. Alembic creates the schema on the dedicated production
database volume and seeds only the required default NDA. Hosts must be loaded
separately. The legacy Windows Vite and Uvicorn development workflow remains
available through `start.bat`, `npm run dev`, and
`uvicorn backend.main:app --reload`.

The current deployment is HTTP-only and the application does not implement
authentication. Keep it on a trusted network until TLS and authentication are
configured.