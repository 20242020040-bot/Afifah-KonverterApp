# KonverterApp

Aplikasi mobile **Konverter Satuan** berbasis React Native dan Expo. Aplikasi ini membantu mengonversi beberapa satuan umum dengan cepat melalui antarmuka yang sederhana, responsif, dan bertema merah-hitam (**Crimson Night Edition**).

## Tampilan Aplikasi

Berikut tampilan aplikasi saat dijalankan di perangkat Android:

![Tampilan aplikasi Konverter Satuan](ss%20konverter%20app.jpeg)

## Fitur Utama

- Memilih jenis konversi langsung melalui tombol kategori.
- Mengonversi nilai secara langsung setelah angka dimasukkan.
- Menukar arah konversi untuk menghitung nilai dari satuan sebaliknya.
- Memvalidasi masukan dan menampilkan peringatan jika nilai bukan angka.
- Menghapus masukan dengan tombol **Hapus**.
- Menggunakan tampilan merah-hitam dengan ornamen visual dan animasi.

## Daftar Konversi Saat Ini

- Km ke Mil
- Kg ke Pon (lb)
- Meter ke Kaki (ft)
- Liter ke Galon (gal)
- Celsius ke Fahrenheit

Semua konversi mendukung arah normal dan arah balik.

## Teknologi

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- JavaScript dengan Functional Component dan Hooks

## Cara Menjalankan di Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut dari folder proyek:

1. Pasang dependency:

   ```bash
   npm install
   ```

2. Mulai Expo:

   ```bash
   npm start
   ```

3. Buka aplikasi menggunakan Expo Go dengan memindai QR code yang ditampilkan di terminal, atau pilih target dari terminal Expo:

- Android: tekan a
- iOS: tekan i
- Web: tekan w

## Menambah Konversi Baru

Tambahkan objek baru ke array `KONVERSI` di `App.js`. Objek berisi properti berikut:

- `id`: identifier unik untuk jenis konversi.
- `label`: nama yang ditampilkan pada tombol.
- `satuanAsal`: satuan nilai masukan.
- `satuanHasil`: satuan hasil konversi.
- `hitung`: fungsi rumus konversi utama.
- `hitungBalik`: fungsi rumus untuk arah sebaliknya.

Contoh konsep:

- Meter ke Yard
- Liter ke Mililiter

## Validasi Input

Masukan diproses sebagai angka, termasuk angka desimal. Jika nilai yang dimasukkan bukan angka, aplikasi menampilkan pesan **“Input harus berupa angka.”**

## Struktur Proyek

- `App.js`: antarmuka, logika konversi, validasi, dan styling.
- `index.js`: entry point aplikasi.
- `app.json`: konfigurasi Expo.
- `assets/`: ikon dan aset aplikasi.
- `ss konverter app.jpeg`: screenshot tampilan aplikasi.

## Lisensi

Menggunakan lisensi sesuai file LICENSE pada project ini.
