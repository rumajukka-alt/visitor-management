// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: KioskLayout.jsx
// Copyright: BigJ @2026
// --------------------------------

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
            </Frame>
        </main>
    );
}
