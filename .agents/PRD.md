# PRD — Portal & Smart SPMB SD My Dolphin Christian School

- **URL Publik**: `https://spmb-mydolphin.vercel.app/` (satu-satunya akses publik)
- **Monorepo (`npm workspaces`)**: `apps/frontend`, `apps/backend`, `packages/db`, `packages/storage`, `packages/shared`

## 1. Peran & RBAC (Tepat 2 Akun Internal)
- **Publik / Wali Murid**: Informasi sekolah, dokumen akademik tayang, AI Chatbot SPMB, formulir daftar SPMB, cek status.
- **Admin (`ADMIN`)**: Verifikasi pendaftar & berkas, cetak formulir A4, draf WhatsApp, ekspor Excel (`.xlsx`), kelola **Dokumen Akademik**.
- **Superadmin (`SUPERADMIN`)**: Semua akses Admin + hapus permanen pendaftar + kelola 2 akun RBAC (`SUPERADMIN` & `ADMIN`).

## 2. Backend (`apps/backend` + `packages/*`)
- **Runtime**: Hono API (privat di Vercel `spmb-mydolphin-backend`, terkunci Deployment Protection + `robots.txt Disallow: /`, hanya diakses server-to-server via `x-vercel-protection-bypass`).
- **Database (`packages/db`)**: Prisma 7 + Neon Postgres (`DATABASE_URL` pooled untuk runtime, `DATABASE_URL_UNPOOLED` direct untuk migrasi/seed).
  - `User`: akun RBAC (`SUPERADMIN | ADMIN`, `isActive`).
  - `Registration` & `RegistrationDocument`: data formulir wali murid + 5 berkas (4 wajib, 1 opsional) + status verifikasi, NIS, tanggal masuk, catatan panitia.
  - `AcademicDocument`: dokumen kalender/informasi akademik (`isPublished`, metadata file).
- **Storage (`packages/storage`)**: Neon Object Storage (`files-sdk`, bucket privat `uploads`, presigned URL 1 jam, cleanup otomatis saat hapus/ganti).
  - `spmb/*` (maks. 2MB: JPG/PNG/PDF) · `academic/*` (maks. 10MB: PDF/JPG/PNG/WEBP).
- **Endpoint Utama**:
  - Publik (via proxy FE): `GET /api/health`, `POST|DELETE /api/uploads`, `GET|POST /api/registrations`, `GET /api/academic-documents`.
  - Internal Auth: `POST /api/auth/verify`.
  - Admin (`x-staff-role`): `/api/admin/overview`, `/api/admin/registrations` (+ `export`, `:id`, `DELETE` khusus Superadmin), `/api/admin/academic-documents` (+ `upload`, `:id`), `/api/admin/users` (khusus Superadmin).
- **Keamanan & Error**: `secureHeaders()`, strict CORS (`CORS_ORIGIN`), global `app.onError()` & `app.notFound()` JSON.

## 3. Frontend (`apps/frontend`)
- **Stack**: Next.js 16 (App Router) + Tailwind CSS v4 + NextAuth v5 (JWT + `proxy.ts` `no-store`).
- **Halaman Publik**:
  - `/` (Beranda), `/profil` (5 tab), `/akademik` (dinamis dari DB + pratinjau PDF/gambar & unduh), `/kesiswaan` (4 tab), `/spmb` (Alur & Syarat, Formulir 4 langkah, Cek Status).
  - **AI Chatbot (`/api/chat`)**: Vercel AI SDK + Gemini Flash (`gemini-3.5-flash-lite`), dibatasi khusus konteks SD My Dolphin & SPMB.
- **Admin (`/login-staf` → `/admin`)**:
  - Layout T-shape (top bar `h-14`, floating white collapsible sidebar, konten utama jarak `16px`).
  - Menu: **Ringkasan**, **Data Pendaftar**, **Dokumen Akademik**, **Kelola Akses** (Superadmin).
- **Keamanan, Error & Performa**:
  - Security headers di `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`).
  - Rate limiter (`lib/rate-limit.ts`) pada `/api/chat`, `/api/registrations`, `/api/uploads`.
  - Error boundaries: `error.tsx`, `global-error.tsx`, `not-found.tsx`, `(admin)/error.tsx`, + banner error di Admin.
  - Performa: tanpa splash screen/delay render, dynamic import (`ChatbotPanel`, `xlsx`, modal), AVIF/WebP + cache immutable `/images/*`.

## 4. Deployment (Vercel + Neon)
- 1 repo GitHub (`Danisuhandi/Project-TA`, branch `main`) → 2 proyek Vercel (`sin1`, Node `22.x`): `spmb-mydolphin` (publik) & `spmb-mydolphin-backend` (privat).
