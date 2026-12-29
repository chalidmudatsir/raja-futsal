// Tempel konfigurasi dari Firebase Console > Project settings > Your apps > Web app.
// Nilai-nilai ini memang boleh terlihat publik. Yang menjaga data adalah firestore.rules.
// Selama apiKey kosong, game tetap jalan dan data disimpan di perangkat saja.
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Email Google yang melihat tombol Panel admin. Harus sama dengan yang ada di firestore.rules.
// Daftar ini hanya memunculkan tombol. Izin sebenarnya diperiksa oleh firestore.rules.
window.ADMIN_EMAILS = ["EMAIL_ADMIN@gmail.com"];
