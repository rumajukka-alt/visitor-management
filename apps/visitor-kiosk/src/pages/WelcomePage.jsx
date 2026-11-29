// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: WelcomePage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import KioskLayout from "../components/KioskLayout";
import { getLanguage, languages, setLanguage, translate } from "../services/language";
import { clearRegistration } from "../services/registration";

export default function WelcomePage() {
    const navigate = useNavigate();
    const [language, updateLanguage] = useState(getLanguage);

    function chooseLanguage(nextLanguage) {
        setLanguage(nextLanguage);
        updateLanguage(nextLanguage);
    }

    function startRegistration() {
        clearRegistration();
        navigate("/visitor");
    }

    return (
        <KioskLayout language={language}>
            <section className="welcome-content" aria-labelledby="welcome-title">
                <p className="welcome-eyebrow">VISITOR CHECK-IN</p>
                <h1 id="welcome-title">{translate(language, "welcomeTitle")}</h1>
                <p className="welcome-description">{translate(language, "welcomeText")}</p>
                <button className="kiosk-button kiosk-button-primary welcome-start" onClick={startRegistration}>
                    {translate(language, "start")}
                    <span aria-hidden="true">→</span>
                </button>
            </section>
            <div className="language-picker" aria-label="Language">
                {languages.map(({ code, label }) => (
                    <button
                        aria-pressed={language === code}
                        className={language === code ? "language-option is-active" : "language-option"}
                        key={code}
                        onClick={() => chooseLanguage(code)}
                        type="button"
                    >
                        {label}
                    </button>
                ))}
            </div>
        </KioskLayout>
    );
}
