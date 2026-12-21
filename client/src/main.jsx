
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";

import "./index.css";
import App from "./App.jsx";
import { msalInstance } from "./config/msalInstance.js";
import { AuthProvider } from "./context/authContext.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <MsalProvider instance={msalInstance}>
            <AuthProvider>
                <App />
            </AuthProvider>
        </MsalProvider>
    </StrictMode>
);
