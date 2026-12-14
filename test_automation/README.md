<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: README.md
Copyright: BigJ @2026
--------------------------------
-->

# Test automation

Automated tests are organized by test target:

- `backend/` contains PostgreSQL integration tests and live HTTP checks for
  the FastAPI endpoints.
- `visitor-kiosk/` contains Playwright end-to-end tests for the kiosk flow.

Test case descriptions are in `docs/testing/`. The backend pytest settings and
test runner scripts are in this directory.

## Visitor kiosk tests

From this directory, install the locked Node dependencies and Chromium:

```powershell
npm ci
npm run install:browsers
```

Run the eight Playwright tests:

```powershell
npm run test:kiosk
```

Playwright starts the kiosk Vite server and mocks the hosts, NDA, and check-in
endpoints. These tests verify the submitted Unicode name and check-in payload,
as well as the behavior when check-in fails. They do not require PostgreSQL or
a running backend.

## Backend tests

Install the backend and test dependencies from the repository root:

```powershell
python -m pip install -r requirements.txt
python -m pip install -r test_automation/requirements.txt
```

The backend tests use the database settings loaded from the repository-root
`.env`. Start PostgreSQL and ensure the schema and test data are present. Apply
the Alembic migrations first; the root README describes local database setup.
Load the sample visitor/host/visit records once with:

```powershell
psql -h localhost -U postgres -d Visitor_Management -f database/seeds/seed_test_data.sql
```

The script requires the legacy active NDA version and is not safe to rerun
unchanged because host emails are unique. The seed-data test also requires at
least five signatures; the script does not create these, so add suitable
signature fixtures separately before running the full suite. The seven HTTP
endpoint checks also require the API at
`http://127.0.0.1:8000`; override this with `VISITOR_API_BASE_URL` when needed.
Start the API from the repository root in a separate terminal:

```powershell
python -m uvicorn backend.main:app --reload
```

Then run the backend suite from this directory:

```powershell
npm run test:backend
```

The check-in repository unit test can run without PostgreSQL:

```powershell
python -m pytest -q backend/test_visitor_check_in.py
```

It verifies that non-ASCII visitor fields are passed as bound SQL parameters.
It does not replace a live PostgreSQL integration test.

`npm run test:all` runs the backend suite first and then the kiosk suite, so all
backend prerequisites must be running.

From the repository root, `test.bat` checks that PostgreSQL and the minimum
test data are available, starts the backend API in a separate window if needed,
and runs `npm run test:all`. It does not create or reset the database or test
data. Close the API window when it is no longer needed.