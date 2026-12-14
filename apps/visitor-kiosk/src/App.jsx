// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: App.jsx
// Copyright: BigJ @2026
// --------------------------------


import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { CopyrightNoticeProvider } from "./contexts/CopyrightNoticeProvider";
import KioskLifecycleLogger from "./components/KioskLifecycleLogger";

function App() {

    return (
        <CopyrightNoticeProvider>
            <KioskLifecycleLogger />
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </CopyrightNoticeProvider>
    );
}

export default App;