<!--
--------------------------------
Visitor Management System
Version 0.1.5
File: system_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.5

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