import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCRQX-fLI99VqC4ZPMQilS3VErW8ZDPF1k",
  authDomain: "campusresolve-ai.firebaseapp.com",
  projectId: "campusresolve-ai",
  storageBucket: "campusresolve-ai.firebasestorage.app",
  messagingSenderId: "692606795803",
  appId: "1:692606795803:web:b0622a57c382480f9ff8be",
  measurementId: "G-QNCBBGH5F9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;