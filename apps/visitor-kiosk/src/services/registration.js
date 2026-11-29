// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: registration.js
// Copyright: BigJ @2026
// --------------------------------

const registrationKey = "visitor-registration";

export function getRegistration() {
    const saved = sessionStorage.getItem(registrationKey);
    return saved ? JSON.parse(saved) : null;
}

export function saveRegistration(registration) {
    sessionStorage.setItem(registrationKey, JSON.stringify(registration));
}

export function clearRegistration() {
    sessionStorage.removeItem(registrationKey);
    sessionStorage.removeItem("nda-accepted");
}
