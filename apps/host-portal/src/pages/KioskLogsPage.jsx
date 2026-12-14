// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: KioskLogsPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getKioskEvents } from "../services/api";

export default function KioskLogsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        getKioskEvents()
            .then(({ data }) => {
                if (active) setEvents(data);
            })
            .catch((requestError) => {
                console.error("Could not load kiosk event history.", requestError);
                if (active) setError("Kiosk-lokeja ei voitu ladata.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <main style={{ padding: "24px" }}>
            <p><Link to="/">Takaisin hallintapaneeliin</Link></p>
            <h1>Kiosk Logs</h1>
            {loading && <p role="status">Ladataan kiosk-lokeja…</p>}
            {error && <p role="alert">{error}</p>}
            {!loading && !error && events.length === 0 && (
                <p>Kiosk-tapahtumia ei löytynyt.</p>
            )}
            {events.length > 0 && (
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr>
                                <th scope="col">Aikaleima</th>
                                <th scope="col">Laite</th>
                                <th scope="col">Tapahtuma</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map((event) => (
                                <tr key={event.id}>
                                    <td>
                                        <time dateTime={event.created_at}>
                                            {new Intl.DateTimeFormat("fi-FI", {
                                                dateStyle: "short",
                                                timeStyle: "medium",
                                            }).format(new Date(event.created_at))}
                                        </time>
                                    </td>
                                    <td>{event.device_identifier}</td>
                                    <td>{event.event_type}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    );
}