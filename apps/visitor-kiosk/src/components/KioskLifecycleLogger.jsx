// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: KioskLifecycleLogger.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect } from "react";
import { startKioskLifecycleLogging } from "../services/kioskLifecycle";

export default function KioskLifecycleLogger() {
    useEffect(() => startKioskLifecycleLogging(), []);
    return null;
}