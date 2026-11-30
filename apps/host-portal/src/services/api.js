// --------------------------------
// Visitor Management System
// Version 0.1.5
// File: api.js
// Copyright: BigJ @2026
// --------------------------------

import axios from "axios";

const API_BASE = "http://localhost:8000";

export const getVisits = async () => {
    return axios.get(`${API_BASE}/visits`);
};

export const getVisitors = async () => {
    return axios.get(`${API_BASE}/visitors`);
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