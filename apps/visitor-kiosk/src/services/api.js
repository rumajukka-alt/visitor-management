// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: api.js
// Copyright: BigJ @2026
// --------------------------------

import axios from "axios";

export default axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        (import.meta.env.DEV ? "http://192.168.1.108:8000" : "/api")
});