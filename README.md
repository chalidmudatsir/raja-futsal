# Raja Futsal

Game futsal 3D di browser dengan lobi, karir, ranked, turnamen, latihan, dan mabar. Tanpa proses build: cukup unggah file ini apa adanya.

| File | Isi |
| --- | --- |
| `index.html` | Seluruh game |
| `firebase-config.js` | Konfigurasi Firebase dan email admin |
| `firestore.rules` | Aturan keamanan database |
| `manifest.json`, `sw.js` | Membuat game bisa dipasang sebagai aplikasi (PWA) |
| `icon-*.png`, `apple-touch-icon.png` | Ikon aplikasi |
| `.nojekyll` | Supaya GitHub Pages menyajikan file apa adanya |

## 1. Unggah ke GitHub

1. Buat repository baru di github.com, misalnya `raja-futsal`, dengan visibilitas **Public**.
2. Pilih **Add file > Upload files**, masukkan semua file di folder ini, lalu **Commit changes**.
3. Buka **Settings > Pages**. Pada **Source** pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu sebentar. Alamat game: `https://NAMAKAMU.github.io/raja-futsal/`

Di tahap ini game sudah bisa dimainkan, dan karir tersimpan di perangkat masing-masing.

## 2. Siapkan Firebase

1. Buka console.firebase.google.com, lalu buat project baru.
2. **Authentication > Get started > Sign-in method > Google**: aktifkan, isi email dukungan, simpan.
3. **Authentication > Settings > Authorized domains > Add domain**: masukkan `NAMAKAMU.github.io` (tanpa `https://` dan tanpa nama repository).
4. **Firestore Database > Create database**: pilih lokasi terdekat, misalnya `asia-southeast2` (Jakarta), mode **production**.
5. Buka `firestore.rules`, ganti `EMAIL_ADMIN@gmail.com` dengan email Google milikmu. Lalu tempel seluruh isinya di tab **Rules** dan tekan **Publish**.
6. **Project settings > Your apps > Web (`</>`)**: daftarkan aplikasi, lalu salin nilai `firebaseConfig`.
7. Tempel nilai itu ke `firebase-config.js` di GitHub, isi `ADMIN_EMAILS` dengan email yang sama, lalu commit.

Muat ulang game. Setelah **Ketuk untuk masuk**, tombol **Masuk dengan Google** muncul. Akun baru wajib mengisi nama tim sebelum masuk lobi.

## 3. Toko, coin, dan panel admin

- **Poin** adalah uang di dalam game: hasil laga, juara, dan jual pemain.
- **Coin** hanya bertambah lewat persetujuan admin. Pemain tidak bisa menaikkan saldonya sendiri.

Masuk dengan email admin, lalu tekan ikon perisai di lobi:

1. **Pengaturan:** isi cara bayar, nyalakan **Top up dibuka**, lalu simpan.
2. **Paket coin:** atur jumlah coin, bonus, dan harganya.
3. **Barang:** tambah atau ubah jersey, bola, tiket, dan lainnya. Tiap barang bisa punya harga poin, harga coin, atau keduanya. Tekan **Simpan** minimal sekali supaya harga coin terdaftar di server.
4. **Permintaan:** cocokkan kode pembayaran dengan uang yang masuk, lalu setujui.

Pembayaran di sini diperiksa manual. Untuk pembayaran otomatis (QRIS, e-wallet), sambungkan payment gateway seperti Midtrans atau Xendit lewat Cloud Functions yang menulis ke `dompet`.

## 4. Mabar

Kedua pemain masuk dengan Google, lalu satu orang membuat ruang di **Mabar** dan membagikan kode 4 hurufnya. Laga dikirim langsung antar-HP (WebRTC), jadi tidak menghabiskan kuota Firestore.

Sebagian jaringan seluler menolak sambungan langsung. Kalau gagal, coba Wi-Fi. Supaya selalu tersambung, tambahkan server TURN di `iceServers` pada `index.html`.

Kalau sebelumnya sudah memasang versi lama, publikasikan ulang `firestore.rules`, karena sekarang ada aturan untuk ruang mabar.

## 5. Ranked

- 3 bintang naik satu divisi, 3 divisi naik satu tingkat: Perunggu, Perak, Emas, Platinum, Berlian, Raja.
- Musim berganti otomatis tiap awal bulan. Papan peringkat tersimpan di `peringkat/{tahun-bulan}/p`.
- Pencarian lawan memakai koleksi `antre`, lalu laganya langsung antar-HP seperti mabar.
- **Publikasikan ulang `firestore.rules`** setiap kali memperbarui game. Versi ini menambah nama tim di papan peringkat, jadi tanpa aturan baru hasil ranked tidak masuk papan.

**Rank GM (Game Master):** akun admin otomatis mendapat pangkat GM di atas Raja. Daftarnya ada di dokumen `toko/gm` yang hanya bisa ditulis admin, jadi pemain lain tidak bisa memalsukannya. Bisa dimatikan di **Panel admin > Pengaturan**.

Hasil laga dilaporkan oleh HP pemain. Aturan database membatasi kenaikan bintang, tetapi tidak bisa membuktikan bahwa laganya sungguhan. Sebelum mengadakan turnamen berhadiah, hasil laga perlu diverifikasi di server.

## Kalau ada masalah

| Pesan | Penyebab |
| --- | --- |
| Pembelian gagal, coin tidak terpotong | Harga di toko baru berubah, atau aturan belum dipublikasikan ulang |
| Tombol admin tidak muncul | Email di `ADMIN_EMAILS` tidak sama dengan akun yang masuk |
| Domain situs ini belum diizinkan di Firebase | Langkah 2.3 belum benar |
| Belum tersimpan di akun | Aturan di langkah 2.5 belum dipublikasikan, atau internet putus |
| Login Google tidak bisa dimuat | Konfigurasi salah, atau pemblokir iklan menahan Firebase |

## Batasan yang perlu diketahui

- Data karir dihitung di perangkat pemain, jadi pemain yang paham teknis bisa mengubah **poin** miliknya sendiri. Saldo **coin** dijaga aturan server. Karena itu, jangan jual barang yang nilainya penting dengan harga poin.
- Sebelum membuat jual beli antarakun atau pembayaran uang sungguhan, perhitungannya harus dipindah ke server (misalnya Cloud Functions).

## 6. Aplikasi di layar utama (PWA)

- Menu **Install app** di lobi berisi pilihan Android dan iPhone.
- **Android (Chrome):** jendela install muncul langsung.
- **iPhone (Safari):** Apple tidak menyediakan install otomatis, jadi game menampilkan panduan tiga langkah lewat menu Bagikan.
- Setelah `index.html` diganti di GitHub, aplikasi yang sudah terpasang ikut memakai versi baru saat dibuka dengan internet.
- Semua file di atas harus berada di folder yang sama dengan `index.html`.
