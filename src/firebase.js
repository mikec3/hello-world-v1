import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getFunctions, httpsCallable } from 'firebase/functions';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const appCheckSiteKey = import.meta.env.VITE_FIREBASE_APP_CHECK_SITE_KEY;
const isConfigured = Object.values(firebaseConfig).every(Boolean) && Boolean(appCheckSiteKey);

let submitContactMessage;

if (isConfigured) {
  const firebaseApp = initializeApp(firebaseConfig);

  if (import.meta.env.DEV) {
    window.FIREBASE_APPCHECK_DEBUG_TOKEN = import.meta.env.VITE_FIREBASE_APP_CHECK_DEBUG_TOKEN;
  }

  initializeAppCheck(firebaseApp, {
    provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
    isTokenAutoRefreshEnabled: true,
  });

  const functions = getFunctions(firebaseApp, 'us-central1');
  submitContactMessage = httpsCallable(functions, 'submitContactMessage');
}

export async function saveContactMessage(data) {
  if (!submitContactMessage) {
    throw new Error('Firebase is not configured.');
  }

  await submitContactMessage(data);
}