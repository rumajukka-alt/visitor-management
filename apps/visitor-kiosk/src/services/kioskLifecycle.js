// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: kioskLifecycle.js
// Copyright: BigJ @2026
// --------------------------------

import api from "./api";

const DEVICE_ID_KEY = "kiosk-device-id";
let hasReportedOpen = false;

function createDeviceId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
        const values = crypto.getRandomValues(new Uint8Array(16));
        values[6] = (values[6] & 0x0f) | 0x40;
        values[8] = (values[8] & 0x3f) | 0x80;
        const hex = Array.from(values, (value) => value.toString(16).padStart(2, "0"));
        return [
            hex.slice(0, 4).join(""),
            hex.slice(4, 6).join(""),
            hex.slice(6, 8).join(""),
            hex.slice(8, 10).join(""),
            hex.slice(10).join(""),
        ].join("-");
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getDeviceId() {
    try {
        const savedId = window.localStorage.getItem(DEVICE_ID_KEY);
        if (savedId) return savedId;

        const deviceId = createDeviceId();
        window.localStorage.setItem(DEVICE_ID_KEY, deviceId);
        return deviceId;
    } catch (error) {
        console.warn("Kiosk device ID could not be persisted.", error);
        return createDeviceId();
    }
}

function getEventUrl() {
    const baseUrl = (api.defaults.baseURL ?? "").replace(/\/+$/, "");
    return `${baseUrl}/kiosk/event`;
}

function makeEvent(eventType, deviceIdentifier) {
    return {
        event_type: eventType,
        device_identifier: deviceIdentifier,
        user_agent: navigator.userAgent,
    };
}

function reportOpen(event) {
    api.post("/kiosk/event", event).catch((error) => {
        console.warn("Kiosk OPEN event could not be logged.", error);
    });
}

function reportClose(event) {
    const body = JSON.stringify(event);

    try {
        if (navigator.sendBeacon?.(getEventUrl(), body)) return;
    } catch (error) {
        console.warn("Kiosk CLOSE beacon could not be queued.", error);
    }

    fetch(getEventUrl(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body,
        keepalive: true,
    }).catch((error) => {
        console.warn("Kiosk CLOSE event could not be logged.", error);
    });
}

export function startKioskLifecycleLogging() {
    const deviceIdentifier = getDeviceId();
    let closeReported = false;
    const onClose = () => {
        if (closeReported) return;
        closeReported = true;
        reportClose(makeEvent("CLOSE", deviceIdentifier));
    };

    window.addEventListener("beforeunload", onClose);
    window.addEventListener("pagehide", onClose);

    if (!hasReportedOpen) {
        hasReportedOpen = true;
        reportOpen(makeEvent("OPEN", deviceIdentifier));
    }

    return () => {
        window.removeEventListener("beforeunload", onClose);
        window.removeEventListener("pagehide", onClose);
    };
}