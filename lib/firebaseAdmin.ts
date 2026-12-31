// import Admin from "firebase-admin/app"
// var serviceAccount = require("path/to/serviceAccountKey.json");

// const defaultApp = Admin.initializeApp({
//   credential: Admin.credential.cert(serviceAccount),
//   databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app"
// });
import { cert, getApps, initializeApp, ServiceAccount } from 'firebase-admin/app';
import { getDatabase } from 'firebase-admin/database';
const rawJson = process.env.SERVICE_ACCOUNT_JSON!;

const serviceAccount = JSON.parse(rawJson) as ServiceAccount;
if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
    databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app",
  });
}

export const adminRtdb = getDatabase();

