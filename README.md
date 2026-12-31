# TeknoFix Servis — Proyek Akhir Pemrograman Web 1 (Kelompok 06)

Website statis layanan servis laptop & komputer (**TeknoFix**) yang dilengkapi dashboard admin sederhana berbasis Bootstrap 5.3 dan `localStorage` untuk mengelola data antrean servis.

## Link Demo
- Website (GitHub Pages): `https://<username>.github.io/web1-kelompok06/`
- Dashboard Admin: `https://<username>.github.io/web1-kelompok06/admin/index.html`
- Video Presentasi (Unlisted): `<tautan YouTube>`

## Fitur Utama
### Website Statis
- **Beranda (`index.html`)**: Ringkasan layanan utama, panduan audio singkat, dan navigasi.
- **Tentang (`tentang.html`)**: Profil komitmen layanan dan tim teknisi fiktif.
- **Layanan & Harga (`layanan.html`)**: Daftar layanan dengan filter kategori, tabel harga acuan, dan alur servis.
- **Kontak (`kontak.html`)**: Formulir pengajuan servis dengan validasi JavaScript.

### Dashboard Admin
- **Ringkasan (`admin/index.html`)**: Kartu statistik dan `list-group` aktivitas terbaru.
- **Antrean Servis (`admin/data.html`)**: CRUD data antrean (`localStorage`), pencarian, filter status, pengurutan, modal detail (`relatedTarget`), alert validasi, toast, dan mode gelap/terang.
- **Teknisi & Laporan (`admin/laporan.html`)**: Halaman rekapitulasi teknisi.

## Struktur Folder
```text
web1-kelompok06/
├── index.html
├── tentang.html
├── layanan.html
├── kontak.html
├── README.md
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── img/
│   └── media/
├── admin/
│   ├── index.html
│   ├── data.html
│   ├── laporan.html
│   ├── css/admin.css
│   └── js/data.js
└── docs/
    └── logbook.md
```

## Pembagian Tugas Kelompok
| Anggota | Peran | Tanggung Jawab |
| :--- | :--- | :--- |
| **A** — *(Dede Ridho / 2510010414)* | Ketua & Integrator | `index.html`, `admin/index.html`, repositori GitHub, merge, GitHub Pages, `README.md` |
| **B** — *(Syiddatul Muhibah / 2510010281)* | Website Statis | `tentang.html`, `layanan.html`, `admin/laporan.html`, `assets/css/style.css` |
| **C** — *(Seftiana Noormah Darani / 2510010119)* | Dashboard Data | `kontak.html`, `assets/js/main.js`, `admin/data.html`, `admin/css/admin.css`, `admin/js/data.js` |

## Cara Menjalankan Lokal
1. Clone atau ekstrak folder proyek ini.
2. Buka folder di VS Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server**.

## Sumber Aset
Sumber Aset Img
1. Diagnostik-board.jpeg : Gemini
2. Ganti-lcd.jpeg : Gemini
3. Hero-servis.jpeg : Gemini
4. Profil-workshop.jpeg : Gemini
5. Upgrade-ssd.jpeg : Gemini
6. cleaning-thermal.jpeg : Gemini
