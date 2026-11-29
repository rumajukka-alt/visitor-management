// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: App.jsx
// Copyright: BigJ @2026
// --------------------------------


import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {

    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    );
}

export default App;