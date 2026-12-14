// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: DashboardPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSignedVisitors, getVisitorCount } from "../services/api";

export default function DashboardPage() {
    const [visitorCount, setVisitorCount] = useState(0);
    const [showSignatures, setShowSignatures] = useState(false);
    const [signedVisitors, setSignedVisitors] = useState([]);
    const [signaturesLoading, setSignaturesLoading] = useState(false);
    const [signaturesError, setSignaturesError] = useState("");

    useEffect(() => {
        getVisitorCount()
            .then((response) => {
                setVisitorCount(response.data.count);
            })
            .catch((error) => {
                console.error("Count error:", error);
            });
    }, []);

    const toggleSignatures = async () => {
        if (showSignatures) {
            setShowSignatures(false);
            setSignedVisitors([]);
            setSignaturesError("");
            return;
        }

        setShowSignatures(true);
        setSignaturesLoading(true);
        setSignaturesError("");

        try {
            const response = await getSignedVisitors();
            setSignedVisitors(response.data);
        } catch (error) {
            console.error("Signature report error:", error);
            setSignaturesError("Allekirjoitusten lataaminen epäonnistui.");
        } finally {
            setSignaturesLoading(false);
        }
    };

    return (
        <div>
            <h1>Host Portal Dashboard</h1>
            <p><Link to="/kiosk-logs">Kiosk Logs</Link></p>

            <div
                style={{
                    padding: "20px",
                    marginTop: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    width: "300px"
                }}
            >
                <h2>Visitors</h2>

                <p>
                    Total Visitors: {visitorCount}
                </p>
            </div>

            <section
                style={{
                    padding: "20px",
                    marginTop: "20px",
                    border: "1px solid #ddd",
                    borderRadius: "8px"
                }}
            >
                <h2>Allekirjoittaneet vierailijat</h2>
                <p>Näytä allekirjoituksen tehneiden vierailijoiden tiedot ja allekirjoitus.</p>
                <button
                    type="button"
                    onClick={toggleSignatures}
                    disabled={signaturesLoading}
                    aria-expanded={showSignatures}
                    aria-controls="signature-report"
                >
                    {signaturesLoading
                        ? "Ladataan..."
                        : showSignatures
                          ? "Piilota allekirjoitukset"
                          : "Näytä allekirjoitukset"}
                </button>

                {showSignatures && (
                    <div id="signature-report" style={{ marginTop: "20px", overflowX: "auto" }}>
                        {signaturesError && <p role="alert">{signaturesError}</p>}
                        {!signaturesLoading && !signaturesError && signedVisitors.length === 0 && (
                            <p>Allekirjoituksia ei löytynyt.</p>
                        )}
                        {signedVisitors.length > 0 && (
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr>
                                        <th scope="col">Päivämäärä</th>
                                        <th scope="col">Nimi</th>
                                        <th scope="col">Yritys</th>
                                        <th scope="col">Isäntä</th>
                                        <th scope="col">Allekirjoitus</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {signedVisitors.map((visitor) => (
                                        <tr key={`${visitor.signed_at}-${visitor.visitor_first_name}-${visitor.visitor_last_name}`}>
                                            <td>{new Intl.DateTimeFormat("fi-FI", {
                                                dateStyle: "short",
                                                timeStyle: "short"
                                            }).format(new Date(visitor.signed_at))}</td>
                                            <td>{`${visitor.visitor_first_name} ${visitor.visitor_last_name}`.trim()}</td>
                                            <td>{visitor.company}</td>
                                            <td>{`${visitor.host_first_name} ${visitor.host_last_name}`.trim()}</td>
                                            <td>
                                                {visitor.signature_data ? (
                                                    <img
                                                        src={visitor.signature_data}
                                                        alt={`Allekirjoitus: ${visitor.visitor_first_name} ${visitor.visitor_last_name}`}
                                                        style={{
                                                            display: "block",
                                                            width: "180px",
                                                            height: "70px",
                                                            objectFit: "contain",
                                                            border: "1px solid #ddd",
                                                            background: "#fff"
                                                        }}
                                                    />
                                                ) : (
                                                    <span>Anonymisoitu</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}