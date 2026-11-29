// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: SignaturePage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import SignatureCanvas from "react-signature-canvas";
import KioskLayout from "../components/KioskLayout";
import { getLanguage, translate } from "../services/language";
import { getRegistration, saveRegistration } from "../services/registration";

export default function SignaturePage() {
    const navigate = useNavigate();
    const language = getLanguage();
    const registration = getRegistration();
    const signatureRef = useRef(null);
    const [error, setError] = useState("");

    if (!registration) {
        return <Navigate replace to="/visitor" />;
    }

    if (sessionStorage.getItem("nda-accepted") !== "true") {
        return <Navigate replace to="/nda" />;
    }

    function clearSignature() {
        signatureRef.current?.clear();
        setError("");
    }

    function completeRegistration(event) {
        event.preventDefault();
        if (!signatureRef.current || signatureRef.current.isEmpty()) {
            setError(translate(language, "signatureRequired"));
            return;
        }

        try {
            saveRegistration({
                ...registration,
                signature: signatureRef.current.getCanvas().toDataURL("image/png"),
                signedAt: new Date().toISOString(),
            });
            navigate("/complete");
        } catch (saveError) {
            console.error("Could not save the visitor signature in this session.", saveError);
            setError(saveError.message);
        }
    }

    return (
        <KioskLayout
            language={language}
            onSubmit={completeRegistration}
            step={4}
            footer={
                <>
                    <button className="kiosk-button kiosk-button-secondary" onClick={() => navigate("/nda")} type="button">
                        {translate(language, "back")}
                    </button>
                    <button className="kiosk-button kiosk-button-primary" type="submit">
                        {translate(language, "finish")}
                    </button>
                </>
            }
        >
            <div className="page-heading">
                <p className="page-step">{translate(language, "step")} 3 / 4</p>
                <h1>{translate(language, "signatureTitle")}</h1>
                <p>{translate(language, "signatureFor")}: {registration.name} · {registration.company}</p>
            </div>
            <div className="signature-pad">
                <SignatureCanvas
                    backgroundColor="rgba(255,255,255,0)"
                    canvasProps={{
                        "aria-label": translate(language, "signatureTitle"),
                        className: "signature-canvas",
                    }}
                    minWidth={1.5}
                    penColor="#202825"
                    ref={signatureRef}
                />
                <span className="signature-baseline" aria-hidden="true" />
            </div>
            {error && <p className="form-message form-message-error" role="alert">{error}</p>}
            <button className="text-button signature-clear" onClick={clearSignature} type="button">
                {translate(language, "clear")}
            </button>
        </KioskLayout>
    );
}