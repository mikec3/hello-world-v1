const { initializeApp } = require('firebase-admin/app');
const { FieldValue, getFirestore } = require('firebase-admin/firestore');
const { HttpsError, onCall } = require('firebase-functions/v2/https');

initializeApp();

const firestore = getFirestore();

exports.submitContactMessage = onCall(
  {
    region: 'us-central1',
    enforceAppCheck: true,
    maxInstances: 3,
  },
  async (request) => {
    const { name, message, website } = request.data ?? {};

    if (typeof website === 'string' && website.trim()) {
      return { saved: true };
    }

    if (typeof name !== 'string' || typeof message !== 'string') {
      throw new HttpsError('invalid-argument', 'A name and message are required.');
    }

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || cleanName.length > 80 || !cleanMessage || cleanMessage.length > 1000) {
      throw new HttpsError('invalid-argument', 'The name or message is invalid.');
    }

    await firestore.collection('contactMessages').add({
      name: cleanName,
      message: cleanMessage,
      createdAt: FieldValue.serverTimestamp(),
    });

    return { saved: true };
  },
);