import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig, loginRequest } from "../config/authConfig";

// Create MSAL instance
export const msalInstance = new PublicClientApplication(msalConfig);

// Initialize MSAL (returns a promise)
let msalInitialized = false;
const initPromise = msalInstance.initialize().then(() => {
  msalInitialized = true;
});

// Ensure MSAL is initialized before use
async function ensureInitialized() {
  if (!msalInitialized) {
    await initPromise;
  }
}

/**
 * Authentication Manager for Dual Account Support
 * 
 * This module handles separate authentication for two Outlook accounts.
 * Each account maintains its own authentication state.
 */

// Store tokens for both accounts
let account1Token = null;
let account1Account = null;
let account2Token = null;
let account2Account = null;

/**
 * Sign in to Account 1
 */
export async function signInAccount1() {
  await ensureInitialized();
  try {
    const response = await msalInstance.loginPopup({
      ...loginRequest,
      account: account1Account, // Use existing account if available
    });
    
    account1Account = response.account;
    account1Token = response.accessToken;
    
    return {
      success: true,
      account: response.account,
      token: response.accessToken,
    };
  } catch (error) {
    console.error("Account 1 sign-in error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Sign in to Account 2
 */
export async function signInAccount2() {
  await ensureInitialized();
  try {
    const response = await msalInstance.loginPopup({
      ...loginRequest,
      account: account2Account, // Use existing account if available
    });
    
    account2Account = response.account;
    account2Token = response.accessToken;
    
    return {
      success: true,
      account: response.account,
      token: response.accessToken,
    };
  } catch (error) {
    console.error("Account 2 sign-in error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Get access token for Account 1 (with silent refresh if needed)
 */
export async function getAccount1Token() {
  await ensureInitialized();
  if (!account1Account) {
    return null;
  }

  try {
    // Try to get token silently first
    const response = await msalInstance.acquireTokenSilent({
      ...loginRequest,
      account: account1Account,
    });
    
    account1Token = response.accessToken;
    return response.accessToken;
  } catch (error) {
    // If silent token acquisition fails, try popup
    try {
      const response = await msalInstance.acquireTokenPopup({
        ...loginRequest,
        account: account1Account,
      });
      
      account1Token = response.accessToken;
      return response.accessToken;
    } catch (popupError) {
      console.error("Account 1 token acquisition error:", popupError);
      return null;
    }
  }
}

/**
 * Get access token for Account 2 (with silent refresh if needed)
 */
export async function getAccount2Token() {
  await ensureInitialized();
  if (!account2Account) {
    return null;
  }

  try {
    // Try to get token silently first
    const response = await msalInstance.acquireTokenSilent({
      ...loginRequest,
      account: account2Account,
    });
    
    account2Token = response.accessToken;
    return response.accessToken;
  } catch (error) {
    // If silent token acquisition fails, try popup
    try {
      const response = await msalInstance.acquireTokenPopup({
        ...loginRequest,
        account: account2Account,
      });
      
      account2Token = response.accessToken;
      return response.accessToken;
    } catch (popupError) {
      console.error("Account 2 token acquisition error:", popupError);
      return null;
    }
  }
}

/**
 * Sign out from Account 1
 */
export async function signOutAccount1() {
  await ensureInitialized();
  if (account1Account) {
    await msalInstance.logoutPopup({
      account: account1Account,
    });
    account1Account = null;
    account1Token = null;
  }
}

/**
 * Sign out from Account 2
 */
export async function signOutAccount2() {
  await ensureInitialized();
  if (account2Account) {
    await msalInstance.logoutPopup({
      account: account2Account,
    });
    account2Account = null;
    account2Token = null;
  }
}

/**
 * Get Account 1 info
 */
export function getAccount1Info() {
  return account1Account ? {
    username: account1Account.username,
    name: account1Account.name,
  } : null;
}

/**
 * Get Account 2 info
 */
export function getAccount2Info() {
  return account2Account ? {
    username: account2Account.username,
    name: account2Account.name,
  } : null;
}

/**
 * Check if Account 1 is authenticated
 */
export function isAccount1Authenticated() {
  return account1Account !== null;
}

/**
 * Check if Account 2 is authenticated
 */
export function isAccount2Authenticated() {
  return account2Account !== null;
}

