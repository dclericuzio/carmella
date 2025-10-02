# Firebase Authentication Setup

## Overview
This guide will help you set up Firebase Authentication for the admin login system.

## Prerequisites
1. Firebase project created
2. Firebase Authentication enabled
3. Environment variables configured

## Environment Variables
Make sure you have these environment variables in your `.env.local` file:

```env
# Firebase Client Config
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin Config (for server-side verification)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
```

## Setting Up Admin Users

### Method 1: Firebase Console (Recommended for Development)
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Authentication** > **Users**
4. Click **Add user**
5. Enter email and password for your admin user
6. Click **Add user**

### Method 2: Firebase Admin SDK (For Production)
You can create admin users programmatically using the Firebase Admin SDK:

```javascript
// scripts/createAdminUser.js
import admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  }),
});

async function createAdminUser(email, password) {
  try {
    const userRecord = await admin.auth().createUser({
      email: email,
      password: password,
      displayName: 'Admin User',
    });
    
    console.log('Successfully created admin user:', userRecord.uid);
    return userRecord;
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
}

// Create admin user
createAdminUser('admin@yourdomain.com', 'your_secure_password');
```

## Firebase Authentication Rules

### Security Rules
Make sure your Firebase Authentication is properly configured:

1. **Email/Password Provider**: Enable this in Firebase Console > Authentication > Sign-in method
2. **Authorized Domains**: Add your domain to authorized domains
3. **Password Requirements**: Configure minimum password requirements

### Firestore Security Rules (if using Firestore)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access only to authenticated users
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Testing the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/admin` - you should be redirected to `/admin/login`

3. Use the admin credentials you created in Firebase Console

4. You should be able to access the admin panel after successful login

## Troubleshooting

### Common Issues

1. **"Firebase: Error (auth/user-not-found)"**
   - Make sure the user exists in Firebase Console
   - Check if email/password are correct

2. **"Firebase: Error (auth/invalid-email)"**
   - Ensure the email format is valid
   - Check if email is properly formatted

3. **"Firebase: Error (auth/wrong-password)"**
   - Verify the password is correct
   - Check if the user account is enabled

4. **Environment Variables Not Loading**
   - Make sure `.env.local` is in the project root
   - Restart the development server after adding env vars
   - Check that variable names match exactly

### Debug Mode
To enable debug logging, add this to your browser console:
```javascript
localStorage.setItem('firebase:debug', '*');
```

## Production Considerations

1. **Secure Password Policy**: Implement strong password requirements
2. **Rate Limiting**: Add rate limiting for login attempts
3. **Email Verification**: Enable email verification for admin accounts
4. **Two-Factor Authentication**: Consider adding 2FA for admin accounts
5. **Audit Logging**: Log all admin actions for security
6. **HTTPS**: Ensure all communication is over HTTPS
7. **Token Refresh**: Implement proper token refresh handling
