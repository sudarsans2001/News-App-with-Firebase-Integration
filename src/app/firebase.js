import firebase from 'firebase/app';
import 'firebase/auth';

const firebaseConfig = {
  // Your Firebase config here
  apiKey: "AIzaSyDBGo5dP1JZVOC2kahZExC6pIUWtRzYtDg",
  authDomain: "newsapp-1201.firebaseapp.com",
  projectId: "newsapp-1201",
  storageBucket: "newsapp-1201.appspot.com",
  messagingSenderId: "1071581471100",
  appId: "1:1071581471100:web:265ba32ba1ab3673d544f9",
  measurementId: "G-F6VDPK0B7V"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;