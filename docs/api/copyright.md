<!--
--------------------------------
Visitor Management System
File: copyright.md
Copyright: BigJ @2026
--------------------------------
-->

# Kiosk copyright information API

## Endpoint

`GET /copyright`

Returns the copyright notice displayed at the bottom of every visitor kiosk
screen. The values come from the single configured row in
`copyright_info`.

## Response

Status: `200 OK`.

```json
{
  "copyright": "BigJ",
  "year": 2026,
  "status": "Confidential"
}
```

If no notice is configured, the endpoint returns `503 Service Unavailable`.
New development databases seed the row from `database/schema/copyright.sql`;
production databases receive it through the Alembic migration.
