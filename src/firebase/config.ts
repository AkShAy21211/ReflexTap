// src/firebase/config.ts
// ** IMPORTANT **
// This file reads your Firebase configuration from environment variables.
// You must create a `.env.local` file in the root of your project and add the following:
//
// NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
// NEXT_PUBLIC_FIREBASE_APP_ID="..."
// NEXT_PUBLIC_FIREBASE_API_KEY="..."
// NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
// NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
// NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
// NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="..." // <-- PASTE YOUR ID HERE

export const firebaseConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};
