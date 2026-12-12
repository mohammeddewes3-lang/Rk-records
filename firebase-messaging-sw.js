/* Notifications push RK RECORDS (Firebase Cloud Messaging) */
importScripts("https://www.gstatic.com/firebasejs/12.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.12.0/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyBuSsi3pDOGh2loHQ4DThgZZg76Kqi4SNQ",authDomain:"objet-de-rk.firebaseapp.com",projectId:"objet-de-rk",storageBucket:"objet-de-rk.firebasestorage.app",messagingSenderId:"1001107381710",appId:"1:1001107381710:web:7ff1fe8b8c8f170fe89f9f"});
firebase.messaging();
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l)if("focus" in c)return c.focus();return clients.openWindow("./")}))});
