<!--
--------------------------------
Visitor Management System
Version 0.1.4
File: system_overview.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System

Version: 0.1.4

## Architecture

The visitor kiosk and basic host portal are React/Vite applications. They
consume the FastAPI backend, which uses service and repository layers to access
PostgreSQL.

## Components

- **Visitor kiosk**: implemented registration screens, including local NDA
  acceptance and signature capture.
- **Host portal**: visitor list is connected to the API; dashboard and detail
  screens are placeholders.
- **Reception app**: planned; no application files are present.
- **Backend**: read-only GET endpoints for visitors, hosts, visits, NDA, and
  signatures.
- **Database**: PostgreSQL. The kiosk reads localized agreements from
  `nda_documents`; visit records still reference `nda_versions`.

The kiosk keeps registration and signature data in browser session storage;
it does not write them to the backend. See
`architecture_overview.md` for the layer diagram and database initialization
notes.