import firebase from "firebase/compat/app";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
const rawJson = process.env.CLIENT_RTDB!;



// Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBEoFhcfsQsnBCf4vMDrWXlnbRgBk4oyDU",
    authDomain: "tb-multiplayer.firebaseapp.com",
    databaseURL: "https://tb-multiplayer-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "tb-multiplayer",
    storageBucket: "tb-multiplayer.firebasestorage.app",
    messagingSenderId: "224402333666",
   appId: "1:224402333666:web:cce9d04acf438a0d4863bb"
  };

console.log(firebaseConfig)
// Initialize Firebase
export const app = firebase.initializeApp(firebaseConfig);
export const db = getDatabase(app)