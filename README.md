# Azure AD (Microsoft Entra ID) Authentication - Node.js

A complete Node.js Express application with Azure AD authentication using MSAL (Microsoft Authentication Library).

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Step 1: Azure Portal Setup](#step-1-azure-portal-setup)
- [Step 2: Project Setup](#step-2-project-setup)
- [Step 3: Running the Application](#step-3-running-the-application)
- [Step 4: Testing](#step-4-testing)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Production Deployment](#production-deployment)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- ✅ Azure AD (Microsoft Entra ID) authentication
- ✅ Secure token-based session management
- ✅ Protected routes with middleware
- ✅ User profile display
- ✅ Single Sign-On (SSO) support
- ✅ Modern, responsive UI

---

## 🔧 Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Azure Account** - [Create Free Account](https://azure.microsoft.com/free/)

---

## 🌐 Step 1: Azure Portal Setup

### 1.1 Access Azure Portal
1. Go to [https://portal.azure.com](https://portal.azure.com)
2. Sign in with your Microsoft account

### 1.2 Register an Application
1. Search for **"Microsoft Entra ID"** (formerly Azure AD)
2. Click **"App registrations"** → **"+ New registration"**
3. Fill in:
   - **Name**: `NodeJS-Auth-App`
   - **Supported account types**: Choose based on your needs:
     - `Accounts in this organizational directory only` - Single tenant (recommended for testing)
     - `Accounts in any organizational directory` - Multi-tenant
   - **Redirect URI**:
     - Platform: `Web`
     - URI: `http://localhost:3000/auth/callback`
4. Click **"Register"**

### 1.3 Note Down Important Values
After registration, from the **Overview** page, copy:
- ✍️ **Application (client) ID**: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
- ✍️ **Directory (tenant) ID**: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

### 1.4 Create Client Secret
1. Go to **"Certificates & secrets"**
2. Click **"+ New client secret"**
3. Add description: `Development Secret`
4. Choose expiration: `6 months` (or as needed)
5. Click **"Add"**
6. ⚠️ **IMMEDIATELY COPY** the **Value** (it won't be shown again!)
   - ✍️ **Client Secret**: `xxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### 1.5 Configure Authentication (Optional)
1. Go to **"Authentication"**
2. Set **Logout URL**: `http://localhost:3000`
3. Click **"Save"**

---

## 💻 Step 2: Project Setup

### 2.1 Clone/Navigate to Project
```bash
cd /Users/punnamanikumar/Documents/Projects/Azure-Ad
```

### 2.2 Install Dependencies
```bash
npm install
```

### 2.3 Configure Environment Variables
Edit the `.env` file with your Azure AD credentials:

```env
# Azure AD Configuration
AZURE_CLIENT_ID=your-client-id-here
AZURE_TENANT_ID=your-tenant-id-here
AZURE_CLIENT_SECRET=your-client-secret-here

# Application Configuration
PORT=3000
SESSION_SECRET=your-session-secret-change-this-in-production

# Redirect URI (must match Azure AD app registration)
REDIRECT_URI=http://localhost:3000/auth/callback
POST_LOGOUT_REDIRECT_URI=http://localhost:3000
```

---

## 🚀 Step 3: Running the Application

### Start the Server
```bash
npm start
```

### Expected Output
```
╔══════════════════════════════════════════════════════════════╗
║           Azure AD Authentication Demo Server                ║
╠══════════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:3000                    ║
║  Tenant ID: xxxxxxxx...                                      ║
║  Client ID: xxxxxxxx...                                      ║
╚══════════════════════════════════════════════════════════════╝
```

---

## 🧪 Step 4: Testing

### 4.1 Test the Home Page
1. Open browser: [http://localhost:3000](http://localhost:3000)
2. You should see the welcome page

### 4.2 Test Login Flow
1. Click **"Get Started"** or **"Login"**
2. Click **"Sign in with Microsoft"**
3. Enter your Microsoft credentials
4. If first time, you may see a consent screen - click **"Accept"**
5. You should be redirected to the Dashboard

### 4.3 Test Protected Routes
1. Try accessing [http://localhost:3000/dashboard](http://localhost:3000/dashboard) without logging in
2. You should be redirected to the login page
3. After login, the dashboard should show your user info

### 4.4 Test Logout
1. Click **"Logout"** in the navigation
2. You should be signed out and redirected to home

---

## 📁 Project Structure

```
Azure-Ad/
├── src/
│   ├── config/
│   │   └── authConfig.js       # Azure AD MSAL configuration
│   ├── middleware/
│   │   └── authMiddleware.js   # Route protection middleware
│   ├── routes/
│   │   ├── auth.js             # Login, callback, logout routes
│   │   └── protected.js        # Dashboard, profile routes
│   ├── views/
│   │   ├── index.ejs           # Home page
│   │   ├── login.ejs           # Login page
│   │   ├── dashboard.ejs       # User dashboard
│   │   ├── profile.ejs         # User profile
│   │   └── error.ejs           # Error page
│   └── app.js                  # Main Express application
├── .env                        # Environment variables (gitignored)
├── .env.example                # Environment template
├── .gitignore
├── package.json
└── README.md
```

---

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `AZURE_CLIENT_ID` | Application (client) ID from Azure | `068d7121-36af-4751-8535-xxxxx` |
| `AZURE_TENANT_ID` | Directory (tenant) ID from Azure | `fa291e8b-3f6c-4f57-xxxxx` |
| `AZURE_CLIENT_SECRET` | Client secret value | `5QZ8Q~-8XOMI2...` |
| `PORT` | Server port | `3000` |
| `SESSION_SECRET` | Secret for session encryption | `random-secure-string` |
| `REDIRECT_URI` | OAuth callback URL | `http://localhost:3000/auth/callback` |
| `POST_LOGOUT_REDIRECT_URI` | URL after logout | `http://localhost:3000` |

---

## 🏭 Production Deployment

### Checklist for Production

1. **Update Redirect URIs** in Azure Portal
   - Add production URL: `https://yourdomain.com/auth/callback`
   - Update logout URL: `https://yourdomain.com`

2. **Update `.env` for Production**
   ```env
   NODE_ENV=production
   SESSION_SECRET=very-long-random-secure-string
   REDIRECT_URI=https://yourdomain.com/auth/callback
   POST_LOGOUT_REDIRECT_URI=https://yourdomain.com
   ```

3. **Use Persistent Session Store**
   Replace memory store with Redis or MongoDB:
   ```bash
   npm install connect-redis redis
   ```

4. **Enable HTTPS**
   - Required for production OAuth
   - Use reverse proxy (nginx) or cloud provider SSL

5. **Security Recommendations**
   - Set `cookie.secure = true` in session config
   - Use helmet.js for security headers
   - Implement rate limiting
   - Review and minimize API permissions

6. **Rotate Client Secret**
   - Create new secret before expiration
   - Update `.env` with new secret
   - Delete old secret from Azure

---

## 🔧 Troubleshooting

### Common Issues

**Error: AADSTS50011 - Reply URL mismatch**
- Verify the redirect URI in Azure Portal matches exactly: `http://localhost:3000/auth/callback`

**Error: AADSTS700016 - Application not found**
- Check `AZURE_CLIENT_ID` is correct
- Verify the app exists in Azure Portal

**Error: AADSTS7000215 - Invalid client secret**
- Client secret may have expired
- Create a new secret in Azure Portal
- Update `.env` with new value

**Session not persisting**
- Check `SESSION_SECRET` is set
- Clear browser cookies and try again

**Cannot access protected routes**
- Ensure you're logged in
- Check browser console for errors
- Verify session cookie is set

---

## 📚 Resources

- [Microsoft Entra ID Documentation](https://learn.microsoft.com/en-us/entra/identity/)
- [MSAL Node.js Documentation](https://learn.microsoft.com/en-us/azure/active-directory/develop/msal-node-migration)
- [OAuth 2.0 Authorization Code Flow](https://learn.microsoft.com/en-us/azure/active-directory/develop/v2-oauth2-auth-code-flow)

---

## 📄 License

MIT License - feel free to use this project as a starting point for your own applications.
