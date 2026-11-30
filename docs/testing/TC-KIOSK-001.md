<!--
--------------------------------
Visitor Management System
Version 0.1.6
File: TC-KIOSK-001.md
Copyright: BigJ @2026
--------------------------------
-->

# TC-KIOSK-001

## Title

Visitor kiosk registration and signature flow

## Requirements

TR-KIOSK-001 through TR-KIOSK-005

## Automated test

`test_automation/visitor-kiosk/kiosk.spec.js`

## Execution

```powershell
Set-Location test_automation
npm run test:kiosk
```

## Coverage

- Language selection and navigation from the welcome screen
- Visitor details and host selection
- NDA acceptance checkbox gates the continue action
- Empty signature rejected; drawn signature accepted
- Check-in request includes the visitor, host, accepted NDA document, and
  signature data
- Unicode visitor names are submitted intact
- Check-in API failure is displayed and the visitor can retry
- Visitor and host details shown on completion
- Host API failure is displayed and prevents continuation
- Direct navigation to signing without a visitor redirects to visitor details

## Test data and dependencies

Host, NDA, and check-in API responses are mocked. Playwright starts the kiosk
dev server, so no database or backend service is required. These tests verify
the browser request and error handling, not persistence in a live database.
NDA API failure handling and a direct signature-route attempt with visitor
data but no NDA acceptance are not currently covered by the browser tests.

## Result

PASS — 4 tests passed on 2026-11-30.