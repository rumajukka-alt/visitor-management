// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: VisitorInfoPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import KioskLayout from "../components/KioskLayout";
import api from "../services/api";
import { getLanguage, translate } from "../services/language";
import { getRegistration, saveRegistration } from "../services/registration";

export default function VisitorInfoPage() {
    const navigate = useNavigate();
    const language = getLanguage();
    const savedRegistration = getRegistration();
    const [hosts, setHosts] = useState([]);
    const [form, setForm] = useState({
        name: savedRegistration?.name ?? "",
        company: savedRegistration?.company ?? "",
        email: savedRegistration?.email ?? "",
        hostId: savedRegistration?.hostId ?? "",
    });
    const [activeField, setActiveField] = useState("name");
    const [capsLock, setCapsLock] = useState(false);
    const [symbolsLayout, setSymbolsLayout] = useState(false);
    const [hostsLoading, setHostsLoading] = useState(true);
    const [hostsError, setHostsError] = useState("");

    useEffect(() => {
        api.get("/hosts")
            .then(({ data }) => {
                if (!Array.isArray(data)) {
                    throw new Error("The hosts response has an unexpected format.");
                }
                setHosts(data);
            })
            .catch((error) => {
                console.error("Could not load hosts.", error);
                setHostsError(`${translate(language, "hostsError")}: ${error.message}`);
            })
            .finally(() => setHostsLoading(false));
    }, [language]);

    function updateField(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    }

    function addKey(key) {
        setForm((current) => ({
            ...current,
            [activeField]: key === "space"
                ? `${current[activeField]} `
                : key === "backspace"
                    ? current[activeField].slice(0, -1)
                    : `${current[activeField]}${capsLock ? key.toLocaleUpperCase(language) : key}`,
        }));
    }

    const keyboardRows = symbolsLayout
        ? ["1234567890", "@#$%&-+()=^", ".,!?_/:;'\""]
        : ["qwertyuiopå", "asdfghjklöä", "zxcvbnmæø"];

    function continueNext(event) {
        event.preventDefault();
        const selectedHost = hosts.find((host) => String(host[0]) === form.hostId);
        if (!selectedHost) {
            return;
        }

        const [firstName, ...lastName] = form.name.trim().split(/\s+/);
        saveRegistration({
            name: form.name.trim(),
            firstName,
            lastName: lastName.join(" "),
            company: form.company.trim(),
            email: form.email.trim(),
            hostId: form.hostId,
            hostName: `${selectedHost[2]} ${selectedHost[3]}`.trim(),
        });
        sessionStorage.removeItem("nda-accepted");
        navigate("/nda");
    }

    return (
        <KioskLayout
            language={language}
            onSubmit={continueNext}
            step={2}
            footer={
                <>
                    <button className="kiosk-button kiosk-button-secondary" onClick={() => navigate("/")} type="button">
                        {translate(language, "back")}
                    </button>
                    <button className="kiosk-button kiosk-button-primary" disabled={hostsLoading || hosts.length === 0} type="submit">
                        {translate(language, "continue")}
                    </button>
                </>
            }
        >
            <div className="page-heading">
                <p className="page-step">{translate(language, "step")} 1 / 4</p>
                <h1>{translate(language, "visitorTitle")}</h1>
            </div>
            <div className="visitor-form-grid">
                <label className="kiosk-field">
                    <span>{translate(language, "name")}</span>
                    <input
                        autoComplete="name"
                        autoFocus
                        name="name"
                        onChange={updateField}
                        onFocus={() => setActiveField("name")}
                        placeholder="Matti Meikäläinen"
                        required
                        value={form.name}
                    />
                </label>
                <label className="kiosk-field">
                    <span>{translate(language, "company")}</span>
                    <input
                        autoComplete="organization"
                        name="company"
                        onChange={updateField}
                        onFocus={() => setActiveField("company")}
                        placeholder="Toimittaja Oy"
                        required
                        value={form.company}
                    />
                </label>
                <label className="kiosk-field">
                    <span>{translate(language, "email")}</span>
                    <input
                        autoComplete="email"
                        name="email"
                        onChange={updateField}
                        onFocus={() => setActiveField("email")}
                        placeholder="nimi@yritys.fi"
                        required
                        type="email"
                        value={form.email}
                    />
                </label>
                <label className="kiosk-field">
                    <span>{translate(language, "meet")}</span>
                    <select
                        name="hostId"
                        onChange={updateField}
                        onFocus={() => setActiveField("hostId")}
                        required
                        value={form.hostId}
                    >
                        <option value="">{translate(language, "chooseHost")}</option>
                        {hosts.map((host) => (
                            <option key={host[0]} value={String(host[0])}>
                                {host[2]} {host[3]}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            {hostsLoading && <p className="form-message" role="status">{translate(language, "loadingHosts")}</p>}
            {hostsError && <p className="form-message form-message-error" role="alert">{hostsError}</p>}
            {!hostsLoading && !hostsError && hosts.length === 0 && (
                <p className="form-message form-message-error" role="alert">{translate(language, "noHosts")}</p>
            )}
            {activeField !== "hostId" && (
                <div className="screen-keyboard" aria-label={translate(language, "keyboard")}>
                    {keyboardRows.map((row, rowIndex) => (
                        <div className="keyboard-row" key={row}>
                            {rowIndex === 2 && !symbolsLayout && (
                                <button
                                    aria-label={translate(language, "capsLock")}
                                    aria-pressed={capsLock}
                                    className={capsLock ? "keyboard-caps is-active" : "keyboard-caps"}
                                    onClick={() => setCapsLock((current) => !current)}
                                    type="button"
                                >
                                    ⇪
                                </button>
                            )}
                            {[...row].map((key) => (
                                <button key={key} onClick={() => addKey(key)} type="button">
                                    {capsLock ? key.toLocaleUpperCase(language) : key}
                                </button>
                            ))}
                            {rowIndex === 2 && (
                                <button aria-label="Backspace" onClick={() => addKey("backspace")} type="button">⌫</button>
                            )}
                        </div>
                    ))}
                    <div className="keyboard-row keyboard-row-last">
                        <button
                            aria-label={translate(language, symbolsLayout ? "letters" : "symbols")}
                            aria-pressed={symbolsLayout}
                            className="keyboard-layout-toggle"
                            onClick={() => setSymbolsLayout((current) => !current)}
                            type="button"
                        >
                            {symbolsLayout ? "ABC" : "?123"}
                        </button>
                        <button className="keyboard-space" onClick={() => addKey("space")} type="button">
                            {translate(language, "space")}
                        </button>
                    </div>
                </div>
            )}
        </KioskLayout>
    );
}