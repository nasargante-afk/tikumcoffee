import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBJl8sRSCumf4xXnnCPrEnw1RY97IOB0Kk",
  authDomain: "tikumcoffee.firebaseapp.com",
  projectId: "tikumcoffee",
  storageBucket: "tikumcoffee.firebasestorage.app",
  messagingSenderId: "537458155868",
  appId: "1:537458155868:web:be9eab566667355d076199"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const fmtRp = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");