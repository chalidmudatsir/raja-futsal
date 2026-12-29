// Tempel konfigurasi dari Firebase Console > Project settings > Your apps > Web app.
// Nilai-nilai ini memang boleh terlihat publik. Yang menjaga data adalah firestore.rules.
// Selama apiKey kosong, game tetap jalan dan data disimpan di perangkat saja.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBtGYgQmbpflGXoLy6H3G0hTtOdah8j6J4",
  authDomain: "raja-futsal.firebaseapp.com",
  projectId: "raja-futsal",
  storageBucket: "raja-futsal.firebasestorage.app",
  messagingSenderId: "899644971233",
  appId: "1:899644971233:web:eb83d526135031577cffa0"
};

// Email Google yang melihat tombol Panel admin. Harus sama dengan yang ada di firestore.rules.
// Daftar ini hanya memunculkan tombol. Izin sebenarnya diperiksa oleh firestore.rules.
window.ADMIN_EMAILS = ["mchalidmudatsir@gmail.com"];
