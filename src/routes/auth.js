const express = require('express');
const msal = require('@azure/msal-node');
const { msalConfig, REDIRECT_URI, POST_LOGOUT_REDIRECT_URI, SCOPES } = require('../config/authConfig');

const router = express.Router();

// Create MSAL confidential client application
const msalClient = new msal.ConfidentialClientApplication(msalConfig);

/**
 * GET /auth/login
 * Initiates the Azure AD login flow
 */
router.get('/login', async (req, res) => {
    try {
        const authCodeUrlParameters = {
            scopes: SCOPES,
            redirectUri: REDIRECT_URI,
            responseMode: 'query',
        };

        // Generate the authorization URL
        const authUrl = await msalClient.getAuthCodeUrl(authCodeUrlParameters);

        // Redirect user to Microsoft login page
        res.redirect(authUrl);
    } catch (error) {
        console.error('Login error:', error);
        res.render('error', {
            title: 'Login Error',
            message: 'Failed to initiate login',
            error: error.message
        });
    }
});

/**
 * GET /auth/callback
 * Handles the callback from Azure AD after user authentication
 */
router.get('/callback', async (req, res) => {
    try {
        const { code, error, error_description } = req.query;

        // Check for errors from Azure AD
        if (error) {
            throw new Error(`${error}: ${error_description}`);
        }

        if (!code) {
            throw new Error('Authorization code not received');
        }

        // Exchange the authorization code for tokens
        const tokenRequest = {
            code: code,
            scopes: SCOPES,
            redirectUri: REDIRECT_URI,
        };

        const response = await msalClient.acquireTokenByCode(tokenRequest);

        // Store user info in session
        req.session.isAuthenticated = true;
        req.session.user = {
            name: response.account.name,
            username: response.account.username,
            id: response.account.localAccountId,
            tenantId: response.account.tenantId,
        };
        req.session.accessToken = response.accessToken;
        req.session.idToken = response.idToken;

        // Redirect to the originally requested URL or dashboard
        const returnTo = req.session.returnTo || '/dashboard';
        delete req.session.returnTo;
        res.redirect(returnTo);

    } catch (error) {
        console.error('Callback error:', error);
        res.render('error', {
            title: 'Authentication Error',
            message: 'Failed to complete authentication',
            error: error.message
        });
    }
});

/**
 * GET /auth/logout
 * Logs out the user and clears the session
 */
router.get('/logout', (req, res) => {
    // Clear the session
    req.session.destroy((err) => {
        if (err) {
            console.error('Session destruction error:', err);
        }

        // Just redirect to home (local logout)
        // This clears the app session without calling Microsoft logout
        res.redirect('/');
    });
});

/**
 * GET /auth/signout-complete
 * Complete sign-out from both app and Microsoft
 * Renders a page that redirects to Microsoft logout
 */
router.get('/signout-complete', (req, res) => {
    const postLogoutRedirectUri = encodeURIComponent(POST_LOGOUT_REDIRECT_URI);

    // Clear local session
    req.session.destroy(() => { });

    // Redirect to Microsoft's logout endpoint
    // Note: This works with GET for the redirect URL
    res.redirect(`https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/oauth2/v2.0/logout?post_logout_redirect_uri=${postLogoutRedirectUri}`);
});

module.exports = router;
