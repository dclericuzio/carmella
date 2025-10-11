// /lib/firebaseAdmin.js
import { getApps } from "firebase-admin/app";
import admin from "firebase-admin";

if (!getApps().length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      project_id: process.env.FIREBASE_PROJECT_ID,
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      // Replace escaped \n with real newlines if needed
      private_key: (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    }),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, // optional
  });
}

export const db = admin.firestore();
