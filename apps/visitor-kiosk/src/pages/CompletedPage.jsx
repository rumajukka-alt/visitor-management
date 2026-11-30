// --------------------------------
// Visitor Management System
// Version 0.1.5
// File: CompletedPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import KioskLayout from "../components/KioskLayout";
import { getLanguage, translate } from "../services/language";
import { clearRegistration, getRegistration } from "../services/registration";

export default function CompletedPage() {
    const navigate = useNavigate();
    const language = getLanguage();
    const registration = getRegistration();
    const [secondsRemaining, setSecondsRemaining] = useState(4);

    useEffect(() => {
        if (!registration?.signature) {
            return undefined;
        }

        const countdown = window.setInterval(() => {
            setSecondsRemaining((seconds) => Math.max(0, seconds - 1));
        }, 1000);
        const reset = window.setTimeout(() => {
            clearRegistration();
            navigate("/", { replace: true });
        }, 4000);

        return () => {
            window.clearInterval(countdown);
            window.clearTimeout(reset);
        };
    }, [navigate, registration?.signature]);

    if (!registration?.signature) {
        return <Navigate replace to="/visitor" />;
    }

    const signedAt = new Intl.DateTimeFormat(language, {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(registration.signedAt));

    function startOver() {
        clearRegistration();
        navigate("/", { replace: true });
    }

    return (
        <KioskLayout
            language={language}
            step={5}
            footer={
                <div className="completion-footer">
                    <div className="completion-progress" aria-hidden="true">
                        <span style={{ width: `${((4 - secondsRemaining) / 4) * 100}%` }} />
                    </div>
                    <p>{translate(language, "returnHome")} {secondsRemaining} s</p>
                    <button className="text-button" onClick={startOver} type="button">
                        {translate(language, "startOver")}
                    </button>
                </div>
            }
        >
            <div className="completion-content">
                <span className="completion-check" aria-hidden="true">✓</span>
                <h1>{translate(language, "completeTitle")}</h1>
                <p className="completion-message">
                    {registration.hostName} {translate(language, "hostSelected")}
                </p>
                <article className="visitor-ticket">
                    <p className="ticket-label">{translate(language, "visitor")}</p>
                    <strong>{registration.name}</strong>
                    <span>{registration.company}</span>
                    <time dateTime={registration.signedAt}>{signedAt}</time>
                    <p className="ticket-print">{translate(language, "registrationStored")}</p>
                </article>
            </div>
        </KioskLayout>
    );
}