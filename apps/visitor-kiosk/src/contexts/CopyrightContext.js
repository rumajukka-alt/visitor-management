// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: CopyrightContext.js
// Copyright: BigJ @2026
// --------------------------------

import { createContext } from "react";

export const CopyrightContext = createContext({
    notice: null,
    loading: true,
    error: false,
});