/* PÁDEL FARRA — recibe los avisos al móvil (Firebase Cloud Messaging, 07-12-2026).
   Solo avisos: no guarda la app ni toca cómo se carga. La configuración de Firebase es pública por diseño. */
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyCaRPN0DPQqCFfv62HY-5BMVp_eWgTpg80',
  authDomain: 'padel-farra.firebaseapp.com',
  projectId: 'padel-farra',
  storageBucket: 'padel-farra.firebasestorage.app',
  messagingSenderId: '771628532877',
  appId: '1:771628532877:web:a7f4a3c99f5b4eb02ecec4'
});
// Con la app cerrada, Firebase enseña el aviso él solo y, al tocarlo, abre la app.
firebase.messaging();
