
import { initializeApp } from "firebase/app";

import {
  initializeAppCheck,
  ReCaptchaV3Provider
} from "firebase/app-check";

import {
  getAI,
  GoogleAIBackend,
  getGenerativeModel,
  InferenceMode
} from "firebase/ai";

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check configuration
if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
  throw new Error("Firebase configuration is missing. Check .env.local");
}

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);

// Enable App Check debug mode during local development
if (import.meta.env.DEV) {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

// Initialize Firebase App Check
export const appCheck = initializeAppCheck(firebaseApp, {
  provider: new ReCaptchaV3Provider(
    import.meta.env.VITE_RECAPTCHA_SITE_KEY
  ),
  isTokenAutoRefreshEnabled: true,
});

// Initialize Firebase AI Logic
const ai = getAI(firebaseApp, {
  backend: new GoogleAIBackend(),
});

// Hybrid AI model
export const scamModel = getGenerativeModel(ai, {
  mode: InferenceMode.PREFER_ON_DEVICE,
});
