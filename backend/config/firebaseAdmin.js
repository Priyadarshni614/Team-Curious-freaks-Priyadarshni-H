const { initializeApp, cert, getApps } = require("firebase-admin/app");

const serviceAccount = require("./firebase-adminsdk.json");

if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
  });
}

module.exports = { initializeApp, getApps };