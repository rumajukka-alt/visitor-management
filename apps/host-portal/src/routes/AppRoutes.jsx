// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: AppRoutes.jsx
// Copyright: BigJ @2026
// --------------------------------

import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardPage from "../pages/DashboardPage";
import VisitorsPage from "../pages/VisitorsPage";
import VisitorDetailsPage from "../pages/VisitorDetailsPage";
import KioskLogsPage from "../pages/KioskLogsPage";

export default function AppRoutes() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route
                    path="/"
                    element={<DashboardPage />}
                />

                <Route
                    path="/visitors"
                    element={<VisitorsPage />}
                />

                <Route
                    path="/kiosk-logs"
                    element={<KioskLogsPage />}
                />

                <Route
                    path="/visitor/:id"
                    element={<VisitorDetailsPage />}
                />
            </Routes>
        </BrowserRouter>
    );
}