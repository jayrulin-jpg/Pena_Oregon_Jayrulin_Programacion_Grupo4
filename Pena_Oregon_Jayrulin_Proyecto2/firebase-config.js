
const firebaseConfig = {
    apiKey: "AIzaSyDHPkUC-EghMkAumc1_LJ5wiftSZdxsQDU",
    authDomain: "pink-blossom-92f91.firebaseapp.com",
    databaseURL: "https://pink-blossom-92f91-default-rtdb.firebaseio.com",
    projectId: "pink-blossom-92f91",
    storageBucket: "pink-blossom-92f91.firebasestorage.app",
    messagingSenderId: "458704595196",
    appId: "1:458704595196:web:1c2a2dc5d9ad94aee58f79"
};

firebase.initializeApp(firebaseConfig);

window.database = firebase.database();
window.auth = firebase.auth();

window.authReady = window.auth.signInAnonymously()
    .then(() => {
        console.log("Autenticación anónima iniciada correctamente");
    })
    .catch((error) => {
        console.error("Error de autenticación:", error);
        throw error;
    });

console.log("Pink Blossom conectado a Firebase");
