<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: system_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.7

## Architecture

The visitor kiosk and host portal are React/Vite applications. They consume
the FastAPI backend, which uses service and repository layers to access
PostgreSQL. The kiosk submits completed check-ins to `POST /visits/check-in`.

## Components

- **Visitor kiosk**: registration screens, including NDA acceptance and
  signature capture; successful check-ins are persisted through the backend.
- **Host portal**: visitor dashboard, signed-visitor report, and kiosk event
  history.
- **Reception app**: planned; no application files are present.
- **Backend**: check-in endpoint, visitor/host/visit/NDA/signature endpoints,
  copyright notice, and kiosk lifecycle event endpoints.
- **Database**: PostgreSQL. The visit records both the legacy NDA version and
  the localized document accepted by the visitor; the signature is linked to
  the visit.

The kiosk keeps temporary form state in browser session storage. On completion,
visitor, visit, and signature records are written atomically to PostgreSQL.
Existing databases need the migration described in the root README. See
`architecture_overview.md` for the layer diagram and database initialization
notes.

Visitor details and signature data are anonymized after the configured
`VISITOR_RETENTION_DAYS` period (365 days by default), measured from the
signature timestamp.

## Production deployment

The supported production setup is Debian 13 with Nginx, a systemd-managed
FastAPI service, and the company's PostgreSQL server. Nginx serves the kiosk
and host portal and proxies `/api/` to FastAPI. Alembic creates the schema in
the DBA-provisioned database and seeds an example NDA. Hosts must be loaded
separately. Container deployment is not permitted or supported. The Windows
Vite and Uvicorn development workflow remains available through `start.bat`,
`npm run dev`, and `uvicorn backend.main:app --reload`.

The current deployment is HTTP-only and the application does not implement
authentication. Keep it on a trusted network until TLS and authentication are
configured.