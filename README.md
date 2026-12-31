# SJ01_Hacker_An Nisaa — Web Development Study Jam 1

Website profil dan *workspace* sederhana yang dibangun dengan pendekatan **Clean UI / Anti-AI Slop** menggunakan palet warna Google Material (`#F8F9FA`, `#FFFFFF`, `#202124`, `#1A73E8`). Proyek ini mencakup halaman profil utama, autentikasi (**Login** & **Register**), serta **Dashboard** interaktif yang terhubung dengan penyimpanan lokal browser (`localStorage`).

---

## Fitur Utama

- **Profil Utama (`index.html`)** — Kartu profil responsif dengan perkenalan singkat, daftar keahlian, tombol *Sapa Saya*, fitur *Salin Email*, serta pelacak target belajar Study Jam 1.
- **Autentikasi (`login.html` & `register.html`)** — Simulasi registrasi dan login berbasis `localStorage` dengan notifikasi modern.
- **Dashboard (`dashboard.html`)** — Halaman ringkasan aktivitas workspace yang dilindungi sesi login, dilengkapi kartu statistik dan grafik analitik mingguan.
- **Desain Bersih (Anti-AI Slop)** — Fokus pada tipografi yang nyaman dibaca, kontras yang jelas, tata letak responsif, dan tanpa efek visual berlebihan.

---

## Struktur Folder

```text
SJ01_Hacker_An Nisaa/
├── assets/
│   ├── css/
│   │   └── style.css          # Styling utama berbasis palet warna Google
│   ├── img/
│   │   └── photo.svg          # Foto profil / avatar
│   └── js/
│       └── app.js             # Logika Auth (localStorage) & inisialisasi plugin
├── pages/
│   ├── login.html             # Halaman Login
│   ├── register.html          # Halaman Register
│   └── dashboard.html         # Halaman Dashboard (terproteksi sesi)
├── index.html                 # Halaman Profil / Entry Point
└── README.md
