<!--
--------------------------------
Visitor Management System
File: kiosk-lifecycle.md
Copyright: BigJ @2026
--------------------------------
-->

# Kiosk lifecycle logging API

## Endpoints

- `POST /kiosk/event` records an `OPEN` or `CLOSE` event.
- `GET /kiosk/events?limit=100` returns the latest events, newest first.

The browser generates a persistent `kiosk-device-id` in `localStorage` and
sends it with the browser user agent. The API records the request IP and server
timestamp. `CLOSE` is sent using `navigator.sendBeacon()` with a `text/plain`
JSON body to support browser page unload; the endpoint also accepts regular
`application/json` requests.

Example request:

```json
{
  "event_type": "OPEN",
  "device_identifier": "a-persistent-browser-generated-id",
  "user_agent": "Mozilla/5.0 ..."
}
```

Event logging is best effort in the kiosk. An unavailable logging API does not
block visitor registration. `GET /kiosk/events` supports limits from 1 to 500
and returns the event ID, event type, device identifier, and timestamp.

The `kiosk_session_log` table is created by Alembic migration
`0004_kiosk_session_log`. Apply the Alembic migrations to create or update a
development database.
