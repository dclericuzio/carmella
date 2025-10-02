# Admin Login System

## Overview
This admin login system provides Firebase-based authentication for the admin panel with client-side route protection.

## Features
- Firebase Authentication integration
- Email/password authentication
- Real-time authentication state management
- Client-side route protection for all `/admin/*` routes
- Automatic redirect to login page if not authenticated
- Logout functionality with Firebase sign-out
- User display in admin navbar
- Secure token-based authentication

## Setup Required
Before using the admin system, you need to:
1. Set up Firebase Authentication
2. Create admin users in Firebase Console
3. Configure environment variables

## How it Works

### 1. Login Page (`/login`)
- Simple form with email and password fields
- Uses Firebase Authentication for credential validation
- Real-time authentication state management
- Redirects to admin dashboard on successful login

### 2. Protected Route Component (`components/auth/ProtectedRoute.js`)
- Client-side route protection for admin routes
- Checks Firebase authentication state
- Redirects unauthenticated users to login page
- Shows loading state during authentication check

### 3. Firebase Auth Service (`lib/authService.js`)
- Centralized authentication management
- Firebase Authentication integration
- Real-time auth state listeners
- Sign in/out functionality

### 4. Admin Context (`contexts/AdminContext.js`)
- Manages authentication state from Firebase
- Provides logout functionality
- Real-time user state updates
- Integrates with Firebase Auth

### 5. Admin Navbar (`components/organisms/admin-navbar.js`)
- Displays current user information from Firebase
- Provides logout button with Firebase sign-out
- Integrates with admin context

## File Structure
```
app/
├── login/
│   ├── layout.js          # Login page layout (no navbar)
│   └── page.js            # Login form component
├── (admin)/
│   ├── admin/
│   │   ├── layout.js      # Admin layout with navbar
│   │   └── page.js        # Admin dashboard (redirects to works)
│   └── test-redirect/
│       └── page.js        # Test page for debugging
├── api/
│   └── verify-auth/
│       └── route.js       # Firebase token verification API
components/
├── auth/
│   └── ProtectedRoute.js  # Route protection component
lib/
├── firebaseClient.js      # Firebase client configuration
├── authService.js         # Authentication service
└── verifyToken.js         # Server-side token verification
contexts/AdminContext.js   # Authentication context
scripts/
└── createAdminUser.js     # Admin user creation script
```

## Security Features
- Firebase Authentication with secure token management
- Server-side token verification capability
- Real-time authentication state monitoring
- Secure logout with token cleanup
- Client-side route protection
- Environment variable configuration

## Usage
1. Set up Firebase Authentication (see FIREBASE_SETUP.md)
2. Create admin users in Firebase Console or using the script
3. Navigate to `/admin` - will redirect to `/login`
4. Enter your Firebase credentials
5. Access admin panel at `/admin/works`
6. Use logout button in navbar to sign out

## Creating Admin Users

### Method 1: Firebase Console
1. Go to Firebase Console > Authentication > Users
2. Click "Add user"
3. Enter email and password
4. Click "Add user"

### Method 2: Script (Recommended)
```bash
# Install dependencies first
npm install

# Create admin user
node scripts/createAdminUser.js admin@yourdomain.com yourSecurePassword123 "Admin User"
```
