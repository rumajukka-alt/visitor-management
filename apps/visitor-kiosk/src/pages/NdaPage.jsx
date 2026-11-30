// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: NdaPage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import KioskLayout from "../components/KioskLayout";
import api from "../services/api";
import { getLanguage, translate } from "../services/language";
import { getRegistration, saveRegistration } from "../services/registration";

export default function NdaPage() {
    const navigate = useNavigate();
    const language = getLanguage();
    const registration = getRegistration();
    const [nda, setNda] = useState(null);
    const [accepted, setAccepted] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        api.get("/nda/active", { params: { language_code: language } })
            .then(({ data }) => {
                if (!data) {
                    throw new Error(translate(language, "ndaUnavailable"));
                }
                const agreement = { id: data.id, title: data.title, text: data.content };
                if (!agreement.id || !agreement.title || !agreement.text) {
                    throw new Error(translate(language, "ndaUnavailable"));
                }
                if (active) setNda(agreement);
            })
            .catch((requestError) => {
                console.error("Could not load the active NDA.", requestError);
                if (active) setError(`${translate(language, "ndaUnavailable")} ${requestError.message}`);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [language]);

    if (!registration) {
        return <Navigate replace to="/visitor" />;
    }

    return (
        <KioskLayout
            language={language}
            onSubmit={(event) => {
                event.preventDefault();
                sessionStorage.setItem("nda-accepted", "true");
                saveRegistration({ ...registration, ndaDocumentId: nda.id });
                navigate("/signature");
            }}
            step={3}
            footer={
                <>
                    <button className="kiosk-button kiosk-button-secondary" onClick={() => navigate("/visitor")} type="button">
                        {translate(language, "back")}
                    </button>
                    <button className="kiosk-button kiosk-button-primary" disabled={!nda || loading || !accepted} type="submit">
                        {translate(language, "continue")}
                    </button>
                </>
            }
        >
            <div className="page-heading">
                <p className="page-step">{translate(language, "step")} 2 / 4</p>
                <h1>{translate(language, "ndaTitle")}</h1>
                <p>{translate(language, "ndaIntro")}</p>
            </div>
            {loading && <p className="form-message" role="status">…</p>}
            {error && <p className="form-message form-message-error" role="alert">{error}</p>}
            {nda && (
                <article className="nda-document">
                    <h2>{nda.title}</h2>
                    <p>{nda.text}</p>
                </article>
            )}
            <label className="nda-accept">
                <input
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    required
                    type="checkbox"
                />
                <span>{translate(language, "acceptNda")}</span>
            </label>
        </KioskLayout>
    );
}