
// import { PublicClientApplication } from "@azure/msal-browser";
// import { msalConfig } from "./authConfig";

// export const msalInstance = new PublicClientApplication(msalConfig);

// export const initializeMsal = async () => {
//   await msalInstance.initialize();

//   const response = await msalInstance.handleRedirectPromise();

//   if (response?.account) {
//     msalInstance.setActiveAccount(response.account);
//   } else {
//     const accounts = msalInstance.getAllAccounts();

//     if (accounts.length > 0) {
//       msalInstance.setActiveAccount(accounts[0]);
//     }
//   }
// };

import { PublicClientApplication } from "@azure/msal-browser";

import { msalConfig } from "./authConfig";
 
export const msalInstance = new PublicClientApplication(msalConfig);
 
export const initializeMsal = async () => {

  await msalInstance.initialize();
 
  const response = await msalInstance.handleRedirectPromise();
 
  if (response?.account) {

    msalInstance.setActiveAccount(response.account);

  } else {

    const accounts = msalInstance.getAllAccounts();

    if (accounts.length > 0) {

      msalInstance.setActiveAccount(accounts[0]);

    }

  }

};
 
export { loginRequest, apiRequest } from "./authConfig";
 