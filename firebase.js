// Imports Firebase libraries required by the application.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// Firebase project configuration.
// These values connect the application
// to the Cloud Firestore database.
const firebaseConfig = {

    apiKey: "AIzaSyA_hg8qIVnnUpSIaf6eysuDmOgI8ZX7e7c",
    authDomain: "cloudtaskmanager-e1f41.firebaseapp.com",
    projectId: "cloudtaskmanager-e1f41",
    storageBucket: "cloudtaskmanager-e1f41.firebasestorage.app",
    messagingSenderId: "1076914946467",
    appId: "1:1076914946467:web:85e89f32f0d746d5deda16"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export database
export { db };