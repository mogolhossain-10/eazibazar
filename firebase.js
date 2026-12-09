
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB2DS5FCzy4mlWSrtB7i51lNRWZ0Z926I",
  authDomain: "eazibazar.firebaseapp.com",
  projectId: "eazibazar",
  storageBucket: "eazibazar.firebasestorage.app",
  messagingSenderId: "899646075053",
  appId: "1:899646075053:web:fd86d3db833846ee59d624"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
