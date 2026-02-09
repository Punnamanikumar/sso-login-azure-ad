require('dotenv').config();

const express = require('express');
const session = require('express-session');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');

// Import middleware
const { attachUser } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
// Note: In production, use a persistent session store (Redis, MongoDB, etc.)
app.use(session({
    secret: process.env.SESSION_SECRET || 'dev-session-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // Only use secure cookies in production
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
}));

// Attach user data to all views
app.use(attachUser);

// Routes
app.use('/auth', authRoutes);
app.use('/', protectedRoutes);

// Home page
app.get('/', (req, res) => {
    res.render('index', { title: 'Azure AD Authentication Demo' });
});

// Login page
app.get('/login', (req, res) => {
    if (req.session.isAuthenticated) {
        return res.redirect('/dashboard');
    }
    res.render('login', { title: 'Login' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).render('error', {
        title: 'Error',
        message: 'Something went wrong',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Page Not Found',
        message: 'The page you are looking for does not exist',
        error: null,
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════════╗
║           Azure AD Authentication Demo Server                ║
╠══════════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${PORT}                    ║
║  Tenant ID: ${process.env.AZURE_TENANT_ID?.substring(0, 8)}...                             ║
║  Client ID: ${process.env.AZURE_CLIENT_ID?.substring(0, 8)}...                             ║
╚══════════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
