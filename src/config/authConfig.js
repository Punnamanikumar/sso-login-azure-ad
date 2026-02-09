require('dotenv').config();

/**
 * Azure AD (Microsoft Entra ID) Configuration
 * Uses MSAL (Microsoft Authentication Library) for Node.js
 */

const msalConfig = {
    auth: {
        clientId: process.env.AZURE_CLIENT_ID,
        authority: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}`,
        clientSecret: process.env.AZURE_CLIENT_SECRET,
    },
    system: {
        loggerOptions: {
            loggerCallback: (level, message, containsPii) => {
                if (containsPii) return;
                console.log(`[MSAL ${level}] ${message}`);
            },
            piiLoggingEnabled: false,
            logLevel: 3, // Info level
        },
    },
};

// Redirect URIs
const REDIRECT_URI = process.env.REDIRECT_URI || 'http://localhost:3000/auth/callback';
const POST_LOGOUT_REDIRECT_URI = process.env.POST_LOGOUT_REDIRECT_URI || 'http://localhost:3000';

// Scopes for the authentication request
// openid and profile are required for basic user info
const SCOPES = ['openid', 'profile', 'email', 'User.Read'];

module.exports = {
    msalConfig,
    REDIRECT_URI,
    POST_LOGOUT_REDIRECT_URI,
    SCOPES,
};
