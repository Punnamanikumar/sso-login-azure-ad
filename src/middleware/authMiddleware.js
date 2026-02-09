/**
 * Authentication Middleware
 * Protects routes by checking for authenticated session
 */

function isAuthenticated(req, res, next) {
    if (req.session && req.session.isAuthenticated) {
        return next();
    }

    // Store the original URL to redirect after login
    req.session.returnTo = req.originalUrl;
    res.redirect('/auth/login');
}

function attachUser(req, res, next) {
    // Make user data available in all views
    res.locals.isAuthenticated = req.session?.isAuthenticated || false;
    res.locals.user = req.session?.user || null;
    next();
}

module.exports = {
    isAuthenticated,
    attachUser,
};
