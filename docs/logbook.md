## Logbook Kelompok 06 — TeknoFix Servis

**Mata Kuliah:** Pemrograman Web 1  
**Topik / Proyek:** Website Layanan Servis Laptop & Komputer (**TeknoFix Servis**) dengan Dashboard Admin  
**Repositori GitHub:** https://github.com/ridhotamvvan-tech/web1-kelompok06.git  

## Daftar Anggota
| Kode | Nama | NIM | Peran |
| :--- | :--- | :--- | :--- |
| **A** | Dede Ridho | 2510010414 | Ketua & Integrator |
| **B** | Syiddatul Muhibah | 2510010281 | Website Statis |
| **C** | Seftiana Noormah Darani | 2510010119 | Dashboard Data |

---

## Minggu ke-13 (Inisialisasi & Pembagian Tugas)
| Anggota | Yang dikerjakan | Kendala | Rencana minggu depan |
| :--- | :--- | :--- | :--- |
| **A** (Dede Ridho) | Inisialisasi repositori GitHub `web1-kelompok06` dan kerangka awal proyek | - | Finalisasi halaman beranda, dashboard ringkasan, dan integrasi |
| **B** (Syiddatul Muhibah) | Perancangan struktur halaman `tentang.html`, `layanan.html`, dan `admin/laporan.html` | - | Penambahan aset foto, styling CSS, dan penyesuaian responsif |
| **C** (Seftiana Noormah Darani) | Perancangan `kontak.html`, validasi JS, dan halaman dashboard data | - | Implementasi CRUD `localStorage` dan uji Console/Lighthouse |

**Keputusan tim minggu ini:**  
Menggunakan struktur folder `assets/css/style.css` dan `assets/js/main.js` untuk website statis, serta `admin/css/admin.css` dan `admin/js/data.js` dengan Bootstrap 5.3 untuk dashboard admin.

---

## Minggu ke-14 (Implementasi & Integrasi Fitur — 29–30 Desember 2026)
| Anggota | Yang dikerjakan | Kendala | Rencana minggu depan |
| :--- | :--- | :--- | :--- |
| **A** (Dede Ridho) | - Membuat dan memperbarui `index.html`<br>- Membuat `admin/index.html` (kartu statistik & aktivitas terbaru)<br>- Menambahkan `admin/login.html`<br>- Memperbarui `README.md` (7 *commit*) | Penyesuaian tautan navigasi antar halaman statis dan area admin | Finalisasi GitHub Pages, pengecekan tautan demo, dan perekaman video presentasi |
| **B** (Syiddatul Muhibah) | - Membuat `tentang.html` (termasuk bagian Visi & Misi serta tim teknisi)<br>- Membuat `layanan.html` (filter kategori, tabel harga, alur servis)<br>- Membuat `admin/laporan.html`<br>- Menambahkan foto aset dan `assets/css/style.css`<br>- Memperbaiki filter layanan & merapikan file CSS/JS nyasar (12 *commit*) | Terjadi konflik saat *pull/rebase* dan beberapa file CSS/JS berada di luar struktur folder | Uji responsivitas 375 px, 768 px, dan 1280 px serta kelengkapan tangkapan layar laporan |
| **C** (Seftiana Noormah Darani) | - Membuat `kontak.html` dan validasi formulir di `assets/js/main.js`<br>- Membuat `admin/data.html` & `admin/css/admin.css`<br>- Mengimplementasikan CRUD `localStorage`, pencarian, filter status, pengurutan, modal detail/edit, alert validasi, toast, dan mode gelap/terang di `admin/js/data.js`<br>- Membersihkan direktori duplikat di `assets/img/` (15 *commit*) | Struktur direktori `admin/js` dan `assets/img` sempat tidak rapi sehingga perlu dihapus dan diunggah ulang | Uji validasi W3C, Lighthouse mobile, uji navigasi keyboard, dan uji Console DevTools |

**Keputusan tim minggu ini:**  
1. Seluruh aset gambar disimpan di `assets/img/` dan dipanggil dengan *path* relatif yang konsisten.
2. Data antrean servis pada dashboard admin dikelola sepenuhnya di sisi klien menggunakan `localStorage` dengan kunci `teknofix_data_antrean_v1`.
3. Penggabungan perubahan dari masing-masing anggota dilakukan ke *branch* `main` dengan total 34 *commit* terverifikasi.

---

## Minggu ke-15 (Pengujian & Penyusunan Laporan — 31 Desember 2026)
| Anggota | Yang dikerjakan | Kendala | Tindak lanjut / Selesai |
| :--- | :--- | :--- | :--- |
| **A** (Dede Ridho) | Integrasi akhir seluruh halaman, pengecekan `README.md`, dan pengumpulan tautan demo | - | Siap dikumpulkan |
| **B** (Syiddatul Muhibah) | Penyusunan dokumentasi bagian website statis dan pengecekan tampilan responsif | - | Siap dikumpulkan |
| **C** (Seftiana Noormah Darani) | Penyusunan dokumentasi dashboard data, pengujian fitur CRUD/pencarian/modal, serta pengujian akhir | - | Siap dikumpulkan |
