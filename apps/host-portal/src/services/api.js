// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: api.js
// Copyright: BigJ @2026
// --------------------------------

import axios from "axios";

const API_BASE =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.DEV ? "http://localhost:8000" : "/api");

export const getVisits = async () => {
    return axios.get(`${API_BASE}/visits`);
};

export const getVisitors = async () => {
    return axios.get(`${API_BASE}/visitors`);
};

export const getVisitorCount = async () => {
    return axios.get(`${API_BASE}/visitors/count`);
};

export const getHosts = async () => {
    return axios.get(`${API_BASE}/hosts`);
};

export const updateVisitStatus = async (
    visitId,
    status
) => {
    return axios.patch(
        `${API_BASE}/visits/${visitId}`,
        { status }
    );
};