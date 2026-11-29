// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: WelcomePage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useNavigate } from "react-router-dom";

import "../../logo/BigJlogo.png";
import logo from "../../logo/BigJlogo.png";

import "../styles/welcome.css";

export default function WelcomePage() {
    const navigate = useNavigate();

    return (
        <div className="welcome-page">

            <div className="welcome-card">

                <div className="welcome-header">
                    <img
                        src={logo}
                        alt="BigJ"
                        className="welcome-logo"
                    />

                    <span className="welcome-company">
                        Yritys Oy
                    </span>
                </div>

                <div className="welcome-content">
                    <h1>Tervetuloa</h1>

                    <p>
                        Rekisteröidy vierailijaksi alle minuutissa
                    </p>

                    <button
                        className="start-button"
                        onClick={() => navigate("/visitor")}
                    >
                        Aloita →
                    </button>
                </div>

                <div className="welcome-footer">
                    <button className="language-button active">
                        Suomi
                    </button>

                    <button className="language-button">
                        English
                    </button>

                    <button className="language-button">
                        Svenska
                    </button>
                </div>

            </div>

        </div>
    );
}