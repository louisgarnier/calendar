/**
 * Azure AD Authentication Configuration
 * 
 * IMPORTANT: Replace these values with your Azure App Registration details
 * 
 * To get these values:
 * 1. Go to https://portal.azure.com
 * 2. Navigate to Azure Active Directory → App registrations
 * 3. Select your app (or create a new one)
 * 4. Copy the Application (client) ID and Directory (tenant) ID from the Overview page
 */

export const msalConfig = {
  auth: {
    clientId: "YOUR_CLIENT_ID_HERE", // Replace with your Application (client) ID
    authority: "https://login.microsoftonline.com/common", // Supports both work and personal accounts
    redirectUri: window.location.origin, // Will work for localhost:3000 or your hosted URL
  },
  cache: {
    cacheLocation: "sessionStorage", // This configures where your cache will be stored
    storeAuthStateInCookie: false, // Set this to "true" if you are having issues on IE11 or Edge
  }
};

/**
 * Add scopes here for ID token to be used at Microsoft identity platform endpoints.
 * For more information about scopes, see:
 * https://learn.microsoft.com/en-us/azure/active-directory/develop/v2-permissions-and-consent
 */
export const loginRequest = {
  scopes: ["Calendars.Read", "User.Read"]
};

