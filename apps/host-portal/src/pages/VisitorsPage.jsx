// --------------------------------
// Visitor Management System
// Version 0.1.5
// File: VisitorsPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import axios from "axios";

export default function VisitorsPage() {
    const [visitors, setVisitors] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:8000/visitors")
            .then((response) => {
                console.log("Visitors:", response.data);
                setVisitors(response.data);
            })
            .catch((error) => {
                console.error("API error:", error);
            });
    }, []);

    return (
        <div>
            <h1>Visitors</h1>

            <p>Rows: {visitors.length}</p>

            <ul>
                {visitors.map((visitor) => (
                    <li key={visitor[0]}>
                        {visitor[1]} {visitor[2]}
                    </li>
                ))}
            </ul>
        </div>
    );
}