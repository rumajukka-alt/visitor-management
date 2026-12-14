<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: PRODUCTION_ARCHITECTURE.md
Copyright: BigJ @2026
--------------------------------
-->

# Production Architecture

## Visitor Management System

The supported production deployment is Debian 13 with Nginx, a systemd-
managed FastAPI service, and the company's existing PostgreSQL service.
Docker/container deployment is not permitted or supported.

```text
Visitor kiosk ─┐
               ├─ HTTPS ─> Nginx ─> FastAPI (127.0.0.1:8000)
Host portal ───┘                         │
                                        └─> Corporate PostgreSQL
```

Nginx serves the prebuilt kiosk and host portal and forwards `/api/` requests
to FastAPI. PostgreSQL is provisioned and backed up by the company's DBA.
Alembic migrations create the application tables in the `public` schema.

See the detailed [Debian 13 architecture](./PRODUCTION_ARCHITECTURE_DEBIAN13.md),
[installation guide](../INSTALL.md), and [IT handover](./IT_HANDOVER.md) for
the database setup, service configuration, network requirements, and release
steps.

## Security limitation

The current application has no authentication or authorization. It handles
visitor personal data and signature records, so restrict access to an
approved internal network, require HTTPS, and do not publish it to the
internet until an authentication solution has been implemented and reviewed.
