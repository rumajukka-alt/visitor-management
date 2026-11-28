// --------------------------------
// Visitor Management System
// Version 0.1.2
// File: SignaturePage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useNavigate } from "react-router-dom";

export default function SignaturePage() {

    const navigate = useNavigate();

    return (
        <div>

            <h1>Signature</h1>

            <p>
                Signature Canvas Placeholder
            </p>

            <button
                onClick={() => navigate("/complete")}
            >
                Complete
            </button>

        </div>
    );
}