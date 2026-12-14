// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: CopyrightNoticeProvider.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import api from "../services/api";
import { CopyrightContext } from "./CopyrightContext";

export function CopyrightNoticeProvider({ children }) {
    const [notice, setNotice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let active = true;

        api.get("/copyright")
            .then(({ data }) => {
                if (
                    !data
                    || typeof data.copyright !== "string"
                    || !Number.isInteger(data.year)
                    || typeof data.status !== "string"
                ) {
                    throw new Error("The copyright information is incomplete.");
                }
                if (active) setNotice(data);
            })
            .catch((requestError) => {
                if (active) {
                    console.error("Could not load copyright information.", requestError);
                    setError(true);
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <CopyrightContext.Provider value={{ notice, loading, error }}>
            {children}
        </CopyrightContext.Provider>
    );
}