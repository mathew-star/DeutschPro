/**
 * The Firebase web app's public identifiers. They are meant to ship to the
 * browser (they name the project, they grant nothing); restrict the API key to
 * our domains in the Google Cloud console. Analytics is deliberately not used:
 * it sets cookies, and the privacy page promises none for tracking.
 */
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBCHqd-cb7uxDMVVZ1EaYJBzcwhtL1vMPc",
  authDomain: "wortschicht.firebaseapp.com",
  projectId: "wortschicht",
  storageBucket: "wortschicht.firebasestorage.app",
  messagingSenderId: "187539223817",
  appId: "1:187539223817:web:126fc3682eedb64cdb8fd8",
} as const;
