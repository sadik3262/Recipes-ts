// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBpGpnfqJIZzqytU3VlqIh-zc4Lt_CqzF4", // ← এটা তোমার firebase থেকে কপি করবে
  authDomain: "e-commors-project.firebaseapp.com",
  projectId: "e-commors-project",
  storageBucket: "e-commors-project.firebasestorage.app",
  messagingSenderId: "988801186828",
  appId: "1:988801186828:web:4414eaa8834ec4877f0229",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
