// --------------------------------
// Visitor Management System
// Version 0.1.1
// File: NdaPage.jsx
// Copyright: BigJ @2026
// --------------------------------


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function NdaPage() {

    const navigate = useNavigate();
    const [nda, setNda] = useState(null);

    useEffect(() => {
        api.get("/nda/active")
            .then(response => setNda(response.data))
            .catch(() => setNda(null));
    }, []);

    return (
        <div>

            <h1>NDA Agreement</h1>

            {nda ? (
                <>
                    <h2>{nda[2]}</h2>
                    <p>{nda[3]}</p>
                </>
            ) : (
                <p>Visitor NDA could not be loaded.</p>
            )}

            <button
                onClick={() => navigate("/signature")}
            >
                Accept NDA
            </button>

        </div>
    );
}