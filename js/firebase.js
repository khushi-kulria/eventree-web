// Firebase core
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔐 YOUR Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC7qoosXXfNutH2RzsXjx0eDwsIJLfE-Pg",
  authDomain: "eventree-web-21918.firebaseapp.com",
  projectId: "eventree-web-21918",
  appId: "1:871418638648:web:d6e5c0a540fe2bd38711cd"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
};
