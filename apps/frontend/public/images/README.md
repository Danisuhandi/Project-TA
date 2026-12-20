# Dokumentasi Aset Gambar (`public/images`)

Seluruh gambar di proyek ini dikelompokkan berdasarkan fungsi menggunakan penamaan **kebab-case** yang deskriptif dan didaftarkan terpusat di `apps/frontend/src/lib/media-assets.ts`.

## Aturan Penamaan (*Naming Convention*)
- Gunakan huruf kecil dan tanda hubung (`kebab-case`), tanpa spasi atau kode acak (`P1`, `P2`, dst.).
- Kelompokkan per kategori folder: `brand/`, `hero/`, `promo/`, `staff/`, `prestasi/`.
- Selalu impor path melalui `MEDIA_ASSETS` di `@/lib/media-assets` agar tidak ada path yang tersebar atau salah ketik.

---

## Katalog Aset

### 1. `brand/` — Identitas & Logo Sekolah
| File | Nama Lama | Deskripsi & Penggunaan |
| --- | --- | --- |
| `brand/logo-my-dolphin.png` | `P1RB.png` | Logo resmi transparan (Navbar, Footer, Kop Surat, Intro Splash, Login, Fallback Kartu) |
| `brand/logo-my-dolphin-original.jpg` | `P1.jpg` | Arsip logo asli berlatar putih |

### 2. `hero/` — Visual & Banner Utama Beranda
| File | Resolusi | Deskripsi & Penggunaan |
| --- | --- | --- |
| `hero/hero-visual-siswa-batik.jpg` | `996×800` | Visual Kiri Hero (Slide 1, tanpa teks) — Siswa TK & SD berseragam batik oranye-biru di depan gedung sekolah |
| `hero/hero-visual-siswa-olahraga.jpg` | `967×800` | Visual Kiri Hero (Slide 2, tanpa teks) — Siswa SD & TK seragam olahraga dan batik di depan gedung sekolah |
| `hero/hero-visual-siswa-spmb.jpg` | `966×800` | Visual Kiri Hero (Slide 3, tanpa teks) — Siswa seragam olahraga di depan gedung My Dolphin Christian School |
| `hero/hero-spmb-ta-2027-2028.jpg` | `1280×720` (16:9) | Poster penuh 16:9 — SPMB TA 2027/2028 Dibuka (untuk preview/lightbox) |
| `hero/hero-spmb-siswa-batik.jpg` | `1280×720` (16:9) | Poster penuh 16:9 — Siswa seragam batik oranye-biru (untuk preview/lightbox) |
| `hero/hero-spmb-siswa-olahraga.jpg` | `1280×720` (16:9) | Poster penuh 16:9 — Siswa seragam olahraga & batik (untuk preview/lightbox) |

### 3. `promo/` — Poster & Brosur Promosi (Arsip & Pengumuman)
| File | Nama Lama | Deskripsi & Penggunaan |
| --- | --- | --- |
| `promo/brosur-spmb-2027-2028.jpeg` | `P2.jpeg` | Brosur vertikal rincian biaya & program SPMB TA 2027/2028 |
| `promo/milestone-ulang-tahun-20.jpg` | `P3.jpg` | Poster perayaan Happy 20th Birthday SD My Dolphin (17 Juli 2026) |

### 4. `staff/` — Pimpinan & Dewan Guru
| File | Nama Lama | Nama / Peran |
| --- | --- | --- |
| `staff/kepala-sekolah-ermina-deasya.jpg` | `P4.jpg` | Ermina Deasya Zwesty, S.Pd., M.Pd. (Kepala Sekolah) |
| `staff/guru-edgy-christinaningrat.jpeg` | `P5.jpeg` | Edgy Christinaningrat, S.IP., MM (Guru & Tim Pengembang KSP) |
| `staff/guru-febriany.jpg` | `P6.jpg` | Febriany, S.Pd. (Tenaga Pendidik SD) |
| `staff/guru-aditya-pratama.jpeg` | `P7.jpeg` | Aditya Pratama Sihotang (Tenaga Pendidik SD) |
| `staff/guru-jessica.jpg` | `P8.jpg` | Jessica (Tenaga Pendidik SD) |

### 5. `prestasi/` — Dokumentasi Kejuaraan & Prestasi Siswa
| File | Nama Lama | Prestasi & Peraih |
| --- | --- | --- |
| `prestasi/walikota-cup-2026-arjuna-sultan.png` | `P9.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Arjuna Sultan Riansyah |
| `prestasi/walikota-cup-2026-mihika-naura.png` | `P10.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Mihika Naura Arveansyah |
| `prestasi/walikota-cup-2026-mohamed-nehan.png` | `P11.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Mohamed Nehan |
| `prestasi/walikota-cup-2026-ratu-lampads.png` | `P12.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Ratu Lampads Aprilion |
| `prestasi/walikota-cup-2026-arsyla-cania.png` | `P13.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Arsyla Cania Ramadani |
| `prestasi/walikota-cup-2026-alviano-gabriel.png` | `P14.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Alviano Gabriel Sihotang |
| `prestasi/walikota-cup-2026-adam-wijaya.png` | `P15.png` | Medali Perak Pencak Silat Walikota Cup 2026 — Adam Wijaya Syahputra |
| `prestasi/walikota-cup-2026-ghani-rafandra.png` | `P16.png` | Medali Emas Pencak Silat Walikota Cup 2026 — Ghani Rafandra |
| `prestasi/tka-terbaik-fathima-nawra.png` | `P17.png` | Peraih Nilai TKA Terbaik 2025/2026 — Fathima Nawra |
| `prestasi/o2sn-2026-mihika-naura.png` | `P18.png` | Juara 2 O2SN Pencak Silat Tunggal Putri — Mihika Naura Arveansyah |
| `prestasi/o2sn-2026-mihika-arjuna.png` | `P19.png` | Juara 1 & 2 O2SN Pencak Silat — Mihika Naura & Arjuna Sultan |
| `prestasi/o2sn-2026-arjuna-sultan.png` | `P20.png` | Juara 1 O2SN Pencak Silat Tunggal Putra — Arjuna Sultan Riansyah |
