
export const msalConfig = {
  auth: {
    clientId: import.meta.env.VITE_ENTRA_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${
      import.meta.env.VITE_ENTRA_TENANT_ID
    }`,
    redirectUri: "http://localhost:5173"
  }
};

// Microsoft login
export const loginRequest = {
  scopes: ["openid", "profile", "email"]
};

// Backend API permission
export const apiRequest = {
  scopes: [
    `api://${import.meta.env.VITE_API_CLIENT_ID}/access_as_user`
  ]
};
