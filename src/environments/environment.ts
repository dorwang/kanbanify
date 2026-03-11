// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDAQslq5n2lvvyviqedtZHfUeoKqm-xgxU',
  authDomain: 'kanbanify-fd8aa.firebaseapp.com',
  projectId: 'kanbanify-fd8aa',
  storageBucket: 'kanbanify-fd8aa.firebasestorage.app',
  messagingSenderId: '160168526488',
  appId: '1:160168526488:web:a9f30a96b12e7ff8fc06ed',
  measurementId: 'G-MG2ZYNS09L',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
