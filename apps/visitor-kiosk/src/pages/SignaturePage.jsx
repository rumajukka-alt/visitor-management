// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: SignaturePage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import SignatureCanvas from "react-signature-canvas";
import KioskLayout from "../components/KioskLayout";
import api from "../services/api";
import { getLanguage, translate } from "../services/language";
import { getRegistration, saveRegistration } from "../services/registration";

export default function SignaturePage() {
    const navigate = useNavigate();
    const language = getLanguage();
    const registration = getRegistration();
    const signatureRef = useRef(null);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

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

    async function completeRegistration(event) {
        event.preventDefault();
        if (submitting) return;
        if (!signatureRef.current || signatureRef.current.isEmpty()) {
            setError(translate(language, "signatureRequired"));
            return;
        }

        if (!registration.ndaDocumentId) {
            setError(translate(language, "registrationError"));
            return;
        }

        setSubmitting(true);
        try {
            const signature = signatureRef.current.getCanvas().toDataURL("image/png");
            const { data } = await api.post("/visits/check-in", {
                first_name: registration.firstName,
                last_name: registration.lastName,
                company: registration.company,
                email: registration.email,
                host_id: registration.hostId,
                nda_document_id: registration.ndaDocumentId,
                signature_data: signature,
            });
            saveRegistration({
                ...registration,
                signature: true,
                signedAt: new Date().toISOString(),
                visitorId: data.visitor_id,
                visitId: data.visit_id,
            });
            navigate("/complete");
        } catch (saveError) {
            console.error("Could not save the visitor registration.", saveError);
            setError(translate(language, "registrationError"));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <KioskLayout
            language={language}
            onSubmit={completeRegistration}
            step={4}
            footer={
                <>
                    <button className="kiosk-button kiosk-button-secondary" disabled={submitting} onClick={() => navigate("/nda")} type="button">
                        {translate(language, "back")}
                    </button>
                    <button className="kiosk-button kiosk-button-primary" disabled={submitting} type="submit">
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
            <button className="text-button signature-clear" disabled={submitting} onClick={clearSignature} type="button">
                {translate(language, "clear")}
            </button>
        </KioskLayout>
    );
}