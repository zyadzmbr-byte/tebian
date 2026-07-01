// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACnWEDrpolggtmGgUxaUZWuPkG7IuDHsU",
  authDomain: "eltebian-cf026.firebaseapp.com",
  projectId: "eltebian-cf026",
  storageBucket: "eltebian-cf026.firebasestorage.app",
  messagingSenderId: "940552589532",
  appId: "1:940552589532:web:6c7c096a65f025ef612419"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
