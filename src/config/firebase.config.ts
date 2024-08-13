// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDu-bq0UOjCpnYx7o2_KLseEOy4DpGuoCw",
  authDomain: "la-carreta-116af.firebaseapp.com",
  projectId: "la-carreta-116af",
  storageBucket: "la-carreta-116af.appspot.com",
  messagingSenderId: "276225132297",
  appId: "1:276225132297:web:5498dcb37214c4b495f5d8",
  measurementId: "G-1PT1PHSMMS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig;