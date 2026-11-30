// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: DashboardPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { getVisitorCount } from "../services/api";

export default function DashboardPage() {
    const [visitorCount, setVisitorCount] = useState(0);

    useEffect(() => {
        getVisitorCount()
            .then((response) => {
                setVisitorCount(response.data.count);
            })
            .catch((error) => {
                console.error("Count error:", error);
            });
    }, []);

    return (
        <div>
            <h1>Host Portal Dashboard</h1>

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
        </div>
    );
}