// /lib/verifyToken.js
import { getAuth } from 'firebase-admin/auth';
import admin from 'firebase-admin';

// Initialize Firebase Admin if not already initialized
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      project_id: process.env.FIREBASE_PROJECT_ID,
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      private_key: (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    }),
  });
}

export async function verifyFirebaseToken(token) {
  try {
    if (!token) {
      return { valid: false, error: 'No token provided' };
    }

    const decodedToken = await getAuth().verifyIdToken(token);
    return { valid: true, user: decodedToken };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}
