import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {MsalProvider} from "@azure/msal-react";
import App from './App.jsx'
import { msalInstance } from './config/msalInstance.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <MsalProvider instance={msalInstance}>
    <App />
    </MsalProvider>
  </StrictMode>,
)
