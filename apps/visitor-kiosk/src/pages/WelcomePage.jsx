// --------------------------------
// Visitor Management System
// Version 0.1.2
// File: WelcomePage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useNavigate } from "react-router-dom";

export default function WelcomePage() {

    const navigate = useNavigate();

    return (
        <div>
            <h1>Welcome</h1>

            <p>Visitor Management System</p>

            <button
                onClick={() => navigate("/visitor")}
            >
                Start Registration
            </button>
        </div>
    );
}