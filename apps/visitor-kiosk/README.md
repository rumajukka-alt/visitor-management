<!--
--------------------------------
Visitor Management System
Version 0.1.4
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

Visitor details, NDA acceptance, the signature image, and its timestamp are
stored in browser `sessionStorage` only. The kiosk does not persist
registrations or signatures through the backend. Automated browser tests are
documented in `test_automation/README.md`.
