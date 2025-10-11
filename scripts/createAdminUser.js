// scripts/createAdminUser.js
// Run this script to create an admin user in Firebase
// Usage: node scripts/createAdminUser.js

import admin from 'firebase-admin';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      project_id: process.env.FIREBASE_PROJECT_ID,
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      private_key: (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    }),
  });
}

async function createAdminUser(email, password, displayName = 'Admin User') {
  try {
    console.log('Creating admin user...');
    
    const userRecord = await admin.auth().createUser({
      email: email,
      password: password,
      displayName: displayName,
      emailVerified: true, // Set to true for admin users
    });
    
    console.log('✅ Successfully created admin user:');
    console.log(`   UID: ${userRecord.uid}`);
    console.log(`   Email: ${userRecord.email}`);
    console.log(`   Display Name: ${userRecord.displayName}`);
    console.log(`   Email Verified: ${userRecord.emailVerified}`);
    
    return userRecord;
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    
    if (error.code === 'auth/email-already-exists') {
      console.log('💡 User with this email already exists. You can use this email to log in.');
    } else if (error.code === 'auth/invalid-email') {
      console.log('💡 Please provide a valid email address.');
    } else if (error.code === 'auth/weak-password') {
      console.log('💡 Password is too weak. Please use a stronger password.');
    }
    
    throw error;
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.log('Usage: node scripts/createAdminUser.js <email> <password> [displayName]');
    console.log('Example: node scripts/createAdminUser.js admin@example.com mySecurePassword123 "Admin User"');
    process.exit(1);
  }
  
  const [email, password, displayName] = args;
  
  try {
    await createAdminUser(email, password, displayName);
    console.log('\n🎉 Admin user created successfully!');
    console.log('You can now use these credentials to log in to the admin panel.');
  } catch (error) {
    console.log('\n💥 Failed to create admin user.');
    process.exit(1);
  }
}

// Run the script
main();
