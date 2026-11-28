// --------------------------------
// Visitor Management System
// Version 0.1.2
// File: AppRoutes.jsx
// Copyright: BigJ @2026
// --------------------------------


import { Routes, Route } from "react-router-dom";

import WelcomePage from "../pages/WelcomePage";
import VisitorInfoPage from "../pages/VisitorInfoPage";
import NdaPage from "../pages/NdaPage";
import SignaturePage from "../pages/SignaturePage";
import CompletedPage from "../pages/CompletedPage";

export default function AppRoutes() {

    return (
        <Routes>

            <Route
                path="/"
                element={<WelcomePage />}
            />

            <Route
                path="/visitor"
                element={<VisitorInfoPage />}
            />

            <Route
                path="/nda"
                element={<NdaPage />}
            />

            <Route
                path="/signature"
                element={<SignaturePage />}
            />

            <Route
                path="/complete"
                element={<CompletedPage />}
            />

        </Routes>
    );
}