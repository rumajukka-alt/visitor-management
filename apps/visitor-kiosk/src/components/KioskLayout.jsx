// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: KioskLayout.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useContext } from "react";
import { CopyrightContext } from "../contexts/CopyrightContext.js";
import { languages, translate } from "../services/language";
import kioskLogo from "../../logo/BigJlogo.png";

const steps = [1, 2, 3, 4, 5];

export default function KioskLayout({
    step = 0,
    language = "fi",
    children,
    footer,
    onSubmit,
}) {
    const Frame = onSubmit ? "form" : "section";
    const languageLabel = languages.find(({ code }) => code === language)?.shortLabel ?? "FI";
    const { notice, loading, error } = useContext(CopyrightContext);

    return (
        <main className="kiosk-page">
            <Frame
                className="kiosk-card"
                onSubmit={onSubmit}
                noValidate={!onSubmit}
            >
                <header className="kiosk-header">
                    <div className="kiosk-brand">
                        <img className="kiosk-logo" src={kioskLogo} alt="BigJ" />
                    </div>
                    {step > 1 && <span className="kiosk-language">{languageLabel}</span>}
                    {step > 0 && (
                        <div
                            className="kiosk-progress"
                            role="progressbar"
                            aria-label={`${translate(language, "step")} ${step} / ${steps.length}`}
                            aria-valuemin={1}
                            aria-valuemax={steps.length}
                            aria-valuenow={step}
                        >
                            {steps.map((item) => (
                                <span
                                    className={item <= step ? "is-complete" : ""}
                                    key={item}
                                />
                            ))}
                        </div>
                    )}
                </header>
                <div className="kiosk-content">{children}</div>
                {footer && <footer className="kiosk-footer">{footer}</footer>}
                <div className="kiosk-legal" aria-live="polite">
                    {loading && (
                        <span role="status">{translate(language, "copyrightLoading")}</span>
                    )}
                    {error && (
                        <span role="alert">{translate(language, "copyrightError")}</span>
                    )}
                    {notice && (
                        <span>
                            Copyright: {notice.copyright} @{notice.year} v{__APP_VERSION__} {notice.status.toUpperCase()}
                        </span>
                    )}
                </div>
            </Frame>
        </main>
    );
}