const express = require('express');
const { isAuthenticated } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * GET /dashboard
 * Protected route - shows user dashboard with profile info
 */
router.get('/dashboard', isAuthenticated, (req, res) => {
    res.render('dashboard', {
        title: 'Dashboard',
        user: req.session.user,
    });
});

/**
 * GET /profile
 * Protected route - shows detailed user profile
 */
router.get('/profile', isAuthenticated, (req, res) => {
    res.render('profile', {
        title: 'My Profile',
        user: req.session.user,
        accessToken: req.session.accessToken ? 'Available (hidden for security)' : 'Not available',
    });
});

module.exports = router;
