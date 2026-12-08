# KonverterApp

Aplikasi mobile sederhana berbasis React Native (Expo) untuk mengonversi satuan dengan tampilan tema merah-hitam bergaya elegan (Crimson Night Edition).

## Fitur Utama

- Konversi satuan dengan pilihan cepat melalui tombol.
- Tambah konversi baru cukup satu baris di konstanta KONVERSI.
- Tombol Tukar arah untuk konversi kebalikan.
- Validasi input angka dengan pesan peringatan jika input tidak valid.
- Tema UI merah-hitam dengan ornamen visual dan animasi halus.

## Daftar Konversi Saat Ini

- Km ke Mil
- Kg ke Pon (lb)
- Meter ke Kaki (ft)
- Liter ke Galon (gal)
- Celsius ke Fahrenheit

Semua konversi mendukung arah normal dan arah balik.

## Teknologi

- React Native
- Expo
- JavaScript (Functional Component + Hooks)

## Struktur Penting

- App.js: logika utama konversi, validasi input, tombol tukar arah, dan styling tema.
- index.js: entry point aplikasi.
- app.json: konfigurasi Expo.
- assets/: ikon dan aset aplikasi.

## Cara Menjalankan di Lokal

1. Install dependency:

   npm install

2. Jalankan aplikasi:

   npm start

3. Pilih target platform di Expo:

- Android: tekan a
- iOS: tekan i
- Web: tekan w

## Cara Menambah Konversi Baru

Buka App.js, lalu tambahkan satu object baru di array KONVERSI dengan format:

- id: identifier unik
- label: nama konversi di tombol
- satuanAsal: satuan input
- satuanHasil: satuan output
- hitung: rumus konversi utama
- hitungBalik: rumus konversi sebaliknya

Contoh konsep:

- Meter ke Yard
- Liter ke Mililiter

## Validasi Input

Input akan diproses sebagai angka desimal.
Jika pengguna memasukkan nilai non-angka, aplikasi menampilkan pesan:

Input harus berupa angka.

## Repository

Project ini disiapkan untuk di-push ke repository:

https://github.com/20242020040-bot/Afifah-KonverterApp.git

## Lisensi

Menggunakan lisensi sesuai file LICENSE pada project ini.
