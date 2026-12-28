
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";

import "./index.css";
import App from "./App.jsx";

import { msalInstance } from "./config/msalInstance.js";
import { AuthProvider } from "./context/authContext.jsx";

async function initializeMsal() {
  // Initialize Microsoft authentication
  await msalInstance.initialize();

  // Handle response after Microsoft redirects back
  const response = await msalInstance.handleRedirectPromise();

  if (response?.account) {
    msalInstance.setActiveAccount(response.account);
  } else {
    const accounts = msalInstance.getAllAccounts();

    if (accounts.length > 0) {
      msalInstance.setActiveAccount(accounts[0]);
    }
  }

  // Render React application
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <MsalProvider instance={msalInstance}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MsalProvider>
    </StrictMode>
  );
}

initializeMsal().catch((error) => {
  console.error("MSAL initialization failed:", error);
});
