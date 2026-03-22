import firebase from 'firebase/app';
import 'firebase/auth';

const firebaseConfig = {
  // Your Firebase config here
  apiKey: "ENTER THE API KEY",
  authDomain: "newsapp-1201.firebaseapp.com",
  projectId: "newsapp-1201",
  storageBucket: "newsapp-1201.appspot.com",
  messagingSenderId: "",
  appId: "",
  measurementId: ""
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
