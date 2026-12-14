<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: signatures.md
Copyright: BigJ @2026
--------------------------------
-->

<!--
--------------------------------
Visitor Management System
File: signatures.md
--------------------------------
-->

# Signed visitor report API

## Endpoint

`GET /signatures/report`

The host portal calls this endpoint only when a user opens the signed-visitor
report. Each record contains the signature timestamp, visitor name and company,
host name, and the original stored signature image as a PNG data URL.

## Response

Status: `200 OK`.

```json
[
  {
    "signed_at": "2026-12-01T16:15:00+00:00",
    "visitor_first_name": "Äino",
    "visitor_last_name": "Örn",
    "company": "Ångström Oy",
    "host_first_name": "Matti",
    "host_last_name": "Meikäläinen",
    "signature_data": "data:image/png;base64,..."
  }
]
```

Records are ordered newest first. An empty array means no signed visits were
found. The existing `GET /signatures` endpoint remains a metadata-only listing.

The API currently has no authentication. This report contains personal data and
signature images; keep the API restricted to a trusted network until
authentication and authorization are in place.
