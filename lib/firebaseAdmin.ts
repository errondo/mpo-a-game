// import Admin from "firebase-admin/app"

// var serviceAccount = require("path/to/serviceAccountKey.json");

// const defaultApp = Admin.initializeApp({
//   credential: Admin.credential.cert(serviceAccount),
//   databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app"
// });
import serviceAccountJson from '@/tb-multiplayer-firebase-adminsdk-fbsvc-d6f7a834d7.json';
import { cert, getApps, initializeApp, ServiceAccount } from 'firebase-admin/app';
import { getDatabase } from 'firebase-admin/database';

const serviceAccount = serviceAccountJson as ServiceAccount;
if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
    databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app",
  });
}

export const adminRtdb = getDatabase();

