<!--
--------------------------------
Visitor Management System
Version 0.1.4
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
- Visitor and host details shown on completion
- Host API failure is displayed and prevents continuation
- Direct navigation to signing without a visitor redirects to visitor details

## Test data and dependencies

Host and NDA API responses are mocked. Playwright starts the kiosk dev server,
so no database or backend service is required. NDA API failure handling and a
direct signature-route attempt with visitor data but no NDA acceptance are not
currently covered by the browser tests.

## Result

PASS — 3 tests passed on 2026-11-29.
