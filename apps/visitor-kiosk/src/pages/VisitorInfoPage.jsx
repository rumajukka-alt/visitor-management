// --------------------------------
// Visitor Management System
// Version 0.1.2
// File: VisitorInfoPage.jsx
// Copyright: BigJ @2026
// --------------------------------

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

export default function VisitorInfoPage() {

    const navigate = useNavigate();

    const [hosts, setHosts] = useState([]);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        company: "",
        email: "",
        host: ""
    });

    useEffect(() => {

        api.get("/hosts")
            .then(response => {
                setHosts(response.data);
            });

    }, []);

    function continueNext() {

        sessionStorage.setItem(
            "visitor",
            JSON.stringify(form)
        );

        navigate("/nda");
    }

    return (
        <div>

            <h1>Visitor Information</h1>

            <input
                placeholder="First Name"
                onChange={e =>
                    setForm({
                        ...form,
                        firstName: e.target.value
                    })
                }
            />

            <input
                placeholder="Last Name"
                onChange={e =>
                    setForm({
                        ...form,
                        lastName: e.target.value
                    })
                }
            />

            <input
                placeholder="Company"
                onChange={e =>
                    setForm({
                        ...form,
                        company: e.target.value
                    })
                }
            />

            <input
                placeholder="Email"
                onChange={e =>
                    setForm({
                        ...form,
                        email: e.target.value
                    })
                }
            />

            <select
                onChange={e =>
                    setForm({
                        ...form,
                        host: e.target.value
                    })
                }
            >
                <option>Select Host</option>

                {hosts.map(host => (

                    <option
                        key={host[0]}
                        value={host[0]}
                    >
                        {host[2]} {host[3]}
                    </option>

                ))}
            </select>

            <button onClick={continueNext}>
                Continue
            </button>

        </div>
    );
}