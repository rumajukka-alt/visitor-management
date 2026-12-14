<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: check-in.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor check-in API

## Endpoint

`POST /visits/check-in`

The kiosk calls this endpoint after the visitor accepts the active localized
NDA and provides a non-empty signature. A successful response means the
visitor, visit, and signature were committed to PostgreSQL in one transaction.

The endpoint currently has no authentication; deploy it only in a trusted
environment.

## Request

Content type: `application/json`.

| Field | Type | Required | Constraints |
|---|---|---:|---|
| `first_name` | string | Yes | 1–100 characters |
| `last_name` | string | No | Up to 100 characters; defaults to an empty string |
| `company` | string | Yes | 1–255 characters |
| `email` | string | Yes | 1–255 characters |
| `phone` | string or `null` | No | Up to 100 characters |
| `host_id` | UUID | Yes | Must identify an active host |
| `nda_document_id` | UUID | Yes | Must identify an active localized NDA document |
| `signature_data` | string | Yes | 30–2,000,000 characters; kiosk sends a PNG data URL |

Example:

```json
{
  "first_name": "Äino",
  "last_name": "Örn",
  "company": "Ångström Oy",
  "email": "aino@example.test",
  "phone": null,
  "host_id": "00000000-0000-0000-0000-000000000001",
  "nda_document_id": "00000000-0000-0000-0000-000000000002",
  "signature_data": "data:image/png;base64,..."
}
```

The backend uses UTF-8 PostgreSQL connections and bound SQL parameters for
visitor fields, so non-ASCII characters are stored as data rather than
interpreted as part of a SQL statement.

## Successful response

Status: `201 Created`.

```json
{
  "visitor_id": "00000000-0000-0000-0000-000000000003",
  "visit_id": "00000000-0000-0000-0000-000000000004"
}
```

The visit is created with status `CHECKED_IN` and the server's current
`actual_arrival`. Its `nda_document_id` records the accepted localized
document; the legacy active `nda_version_id` relation is also populated.
Signature data and its server timestamp are stored in `signatures`, linked to
the new visit.

## Errors

| Status | Meaning |
|---|---|
| `404 Not Found` | Host is inactive or missing, or the NDA document is inactive or missing |
| `422 Unprocessable Entity` | Request fields are missing, malformed, or outside the documented limits |
| `503 Service Unavailable` | No active legacy NDA version is configured |
| `500 Internal Server Error` | An unexpected backend or database error occurred |

When check-in fails, the kiosk displays a retry message and does not show the
completion screen.

## Database setup

The localized NDA table and example documents are created by the Alembic
migrations. For database provisioning and migration instructions, see the
[Debian 13 installation guide](../INSTALL.md).

## Related tests

- [TC-API-002](../testing/TC-API-002.md)
- The live GET endpoint checks in `test_automation/backend/test_api.py` do not
  exercise this write endpoint.