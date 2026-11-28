// --------------------------------
// Visitor Management System
// Version 0.1.2
// File: api.js
// Copyright: BigJ @2026
// --------------------------------


import axios from "axios";

export default axios.create({
    baseURL: "http://localhost:8000"
});