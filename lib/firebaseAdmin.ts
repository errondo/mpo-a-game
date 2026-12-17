var admin = require("firebase-admin");

var serviceAccount = require("path/to/serviceAccountKey.json");

const defaultApp =admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app"
});
