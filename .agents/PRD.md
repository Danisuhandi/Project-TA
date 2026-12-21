# PRD — Portal & Smart SPMB SD My Dolphin Christian School

- **URL Publik**: `https://spmb-mydolphin.vercel.app/` (satu-satunya akses publik)
- **Monorepo (`npm workspaces`)**: `apps/frontend`, `apps/backend`, `packages/db`, `packages/storage`, `packages/shared`

## 1. Peran & Akses (1 Akun Admin Tunggal)
- **Publik / Wali Murid**: Informasi sekolah, dokumen akademik tayang, AI Chatbot SPMB, formulir daftar SPMB, cek status.
- **Admin (`ADMIN`)**: Akses penuh operasional & sistem — verifikasi pendaftar & berkas, cetak formulir A4, draf WhatsApp, ekspor Excel (`.xlsx`), hapus pendaftar, kelola **Dokumen Akademik**, atur **Pengaturan SPMB** (buka/tutup formulir daftar, cek status, chatbot, banner pengumuman, tahun ajaran, gelombang, kuota, WhatsApp panitia), kelola profil/kata sandi admin, serta pantau riwayat aktivitas (*audit log*).

## 2. Backend (`apps/backend` + `packages/*`)
- **Runtime**: Hono API (privat di Vercel `spmb-mydolphin-backend`, terkunci Deployment Protection + `robots.txt Disallow: /`, hanya diakses server-to-server via `x-vercel-protection-bypass`).
- **Database (`packages/db`)**: Prisma 7 + Neon Postgres (`DATABASE_URL` pooled untuk runtime, `DATABASE_URL_UNPOOLED` direct untuk migrasi/seed).
  - `User`: akun Admin tunggal (`ADMIN`, password `bcrypt` cost 12, `isActive`).
  - `Registration` & `RegistrationDocument`: data formulir wali murid + 5 berkas (4 wajib, 1 opsional) + status verifikasi, NIS, tanggal masuk, catatan panitia.
  - `AcademicDocument`: dokumen kalender/informasi akademik (`isPublished`, metadata file).
  - `SiteSettings`: konfigurasi fitur & periode SPMB dinamis (`registrationOpen`, `statusCheckOpen`, `chatbotEnabled`, `academicYear`, `registrationWave`, `registrationQuota`, `registrationClosedMessage`, `announcementBannerEnabled`, `announcementBannerText`, `whatsappNumber`).
  - `AdminAuditLog`: catatan aktivitas perubahan admin terbaru.
- **Storage (`packages/storage`)**: Neon Object Storage (`files-sdk`, bucket privat `uploads`, presigned URL 1 jam, cleanup otomatis saat hapus/ganti).
  - `spmb/*` (maks. 2MB: JPG/PNG/PDF) · `academic/*` (maks. 10MB: PDF/JPG/PNG/WEBP) + validasi *magic-byte* biner di backend (`hasValidFileSignature`).
- **Endpoint Utama**:
  - Publik (via proxy FE): `GET /api/health`, `GET /api/settings`, `POST|DELETE /api/uploads`, `GET|POST /api/registrations` (terproteksi `registrationOpen` / `statusCheckOpen`), `GET /api/academic-documents`.
  - Internal Auth: `POST /api/auth/verify`.
  - Admin (`x-staff-role: ADMIN`): `/api/admin/overview`, `/api/admin/registrations` (+ `export`, `:id`, filter jalur server-side), `/api/admin/academic-documents` (+ `upload`, `:id`), `/api/admin/settings` (+ `audit-logs`), `/api/admin/account`.
- **Keamanan & Error**: `secureHeaders()`, strict CORS (`CORS_ORIGIN`), global `app.onError()` & `app.notFound()` JSON.

## 3. Frontend (`apps/frontend`)
- **Stack**: Next.js 16 (App Router) + Tailwind CSS v4 + NextAuth v5 (JWT 8 jam + `proxy.ts` `no-store`).
- **Halaman Publik**:
  - `/` (Beranda), `/profil` (5 tab), `/akademik` (dinamis dari DB + pratinjau PDF/gambar & unduh), `/kesiswaan` (4 tab), `/spmb` (Alur & Syarat, Formulir 4 langkah, Cek Status).
  - **AI Chatbot (`/api/chat`)**: Vercel AI SDK + Gemini Flash (`gemini-2.5-flash`), dikontrol `chatbotEnabled`, dibatasi khusus konteks SD My Dolphin & SPMB.
- **Admin (`/login-staf` → `/admin`)**:
  - Layout T-shape (top bar `h-14`, floating white collapsible sidebar, konten utama jarak `16px`).
  - Menu: **Ringkasan**, **Data Pendaftar**, **Dokumen Akademik**, **Pengaturan** (kontrol portal SPMB, profil & kata sandi admin, riwayat aktivitas).
- **Keamanan, Error & Performa**:
  - Security headers di `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Robots-Tag: noindex, nofollow` untuk `/admin`, `/login-staf`, `/api`).
  - Rate limiter (`lib/rate-limit.ts`) pada login staf, `/api/chat`, `/api/registrations`, `/api/uploads`.
  - Error boundaries: `error.tsx`, `global-error.tsx`, `not-found.tsx`, `(admin)/error.tsx`, + banner error di Admin.
  - Performa: tanpa splash screen/delay render, dynamic import (`ChatbotPanel`, `xlsx`, modal), AVIF/WebP + edge caching endpoint publik (`/api/settings`, `/api/academic-documents`, `/api/registrations/stats`).

## 4. Deployment (Vercel + Neon)
- 1 repo GitHub (`Danisuhandi/Project-TA`, branch `main`) → 2 proyek Vercel (`sin1`, Node `22.x`): `spmb-mydolphin` (publik) & `spmb-mydolphin-backend` (privat).
