<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: README.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor kiosk

The kiosk is a React/Vite application served at <http://localhost:5173>.
From the repository root, `start.bat` starts the kiosk, the host portal, and
the local FastAPI backend. It does not start PostgreSQL.

The five screens are implemented in `src/pages`: welcome, visitor details,
NDA, signature, and completion. The kiosk supports Finnish, English, and
Swedish. It loads hosts from `GET /hosts` and the selected-language agreement
from `GET /nda/active?language_code=fi` (replace `fi` with `en` or `sv`).
`visitor_kiosk_all_screens.html` is a static design reference, not the running
application.

Install dependencies and run the development server from this directory:

```powershell
npm install
npm run dev
```

Run `npm run build` to create a production build.

Form details and temporary NDA acceptance are held in browser `sessionStorage`
during registration. When the visitor submits a signature, the kiosk sends the
visitor details, active NDA document ID, and signature image to
`POST /visits/check-in`. The backend stores the visitor, visit, and signature
together in PostgreSQL. The completion screen is shown only after a successful
response; if the request fails, the visitor can retry from the signature step.

The backend and database must be running, and an active host and localized NDA
must be configured. Apply the Alembic migrations before starting the backend;
production setup is documented in `docs/INSTALL.md`.

The on-screen keyboard supports Nordic letters, Caps Lock, and a number/symbol
layout. After a successful check-in, the completion screen returns to the
welcome page after seven seconds. The kiosk also retrieves its copyright
notice from the backend and sends best-effort open/close lifecycle events.
Automated browser tests are documented in `test_automation/README.md`.