import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {MsalProvider} from "@azure/msal-react";
import App from './App.jsx'
import { msalInstance, initializeMsal } from './config/msalInstance.js';
import { AuthProvider } from './context/authContext.jsx';

async function startApp() {

  await initializeMsal();

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <MsalProvider instance={msalInstance}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MsalProvider>
    </StrictMode>
  );
}

startApp();
