import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "snacks-sprint.firebaseapp.com",
  projectId: "snacks-sprint",
  storageBucket: "snacks-sprint.firebasestorage.app",
  messagingSenderId: "345869876807",
  appId: "1:345869876807:web:281688091ad26bd8b5fb62"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export { app, auth }