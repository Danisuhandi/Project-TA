---
description: Aturan batas perubahan Frontend vs Backend, penggunaan skill relevan untuk backend, alur kerja monorepo, dan standar kode SPMB SD My Dolphin Christian School.
---

# Workspace Rules — SPMB SD My Dolphin Christian School (Monorepo)

Aturan ini wajib dipatuhi pada setiap sesi pengembangan di proyek monorepo `spmb-my-dolphin-monorepo`.

## 1. Batas Ketat Frontend (UI/FE) vs Backend (BE)

- **Perubahan UI / Frontend HANYA boleh menyentuh `apps/frontend/`**:
  - Jika permintaan berkaitan dengan tampilan, layout, warna, tipografi, animasi, responsivitas, komponen UI, konten statis, atau aset gambar, batasi seluruh perubahan hanya di dalam `apps/frontend/` (`src/components/`, `src/app/(public)/`, `src/app/globals.css`, `public/images/`, `src/lib/media-assets.ts`).
  - **DILARANG** mengubah `apps/backend/**`, `packages/db/**`, `packages/storage/**`, `packages/shared/**`, `apps/frontend/src/app/api/**`, `apps/frontend/src/lib/proxy-api.ts`, `neon.ts`, maupun `.env.local` saat mengerjakan tugas UI/FE atau perubahan minor.
  - **DILARANG** menjalankan perintah yang mengubah state database/infrastruktur (`db:push`, `db:seed`, `neon deploy`, atau migrasi Prisma) untuk pekerjaan UI/FE.

## 2. Aturan Perubahan Backend & Kewajiban Menggunakan Skill

- **Jangan ubah backend kecuali benar-benar diperlukan**:
  - Perubahan minor, perbaikan tampilan, atau penyesuaian copy/UX **tidak boleh** memodifikasi backend.
  - Backend hanya boleh disentuh bila ada kebutuhan fungsional nyata (bug backend, perubahan kontrak API, penambahan field/tabel database, atau perubahan storage/auth).
  - Bila permintaan terlihat minor tetapi berpotensi menyentuh backend, konfirmasi dulu atau cari solusi murni di sisi frontend sebelum menyentuh backend.
- **Wajib membaca & mengikuti Skill yang relevan sebelum mengubah backend**:
  - Database / Prisma / SQL / Postgres → wajib baca skill `neon-postgres`.
  - Upload berkas / bucket storage → wajib baca skill `neon-object-storage`.
  - Autentikasi / fungsi serverless / layanan Neon lain → wajib baca skill `neon-auth`, `neon-functions`, atau `neon`.
  - Pastikan tidak memecah kontrak API yang dikonsumsi `apps/frontend` (`@spmb/shared`).

## 3. Alur Kerja (*Flow*) Monorepo yang Efisien

- **Struktur Monorepo (`npm workspaces`)**:
  - `apps/frontend` (`@spmb/frontend`): Frontend Next.js 16 + Tailwind CSS v4.
  - `apps/backend` (`@spmb/backend`): Backend Hono API terpisah.
  - `packages/db` (`@spmb/db`): Prisma 7 + Neon Postgres (`pg` pool).
  - `packages/storage` (`@spmb/storage`): Neon Object Storage (`files-sdk`).
  - `packages/shared` (`@spmb/shared`): Skema Zod & tipe bersama FE/BE.
- **Verifikasi sesuai cakupan perubahan**:
  - **Perubahan UI/FE saja**: cukup jalankan `npm run lint` dan `npm run build:frontend` (jangan sentuh/rebuild backend atau database yang tidak berubah).
  - **Perubahan Backend / Shared / DB**: jalankan `npm run lint` dan `npm run build` (full monorepo) serta uji endpoint yang berubah.

## 4. Standar Kualitas Kode & Aset

- **Modularitas**: Jaga setiap komponen/file tetap di bawah 200–300 baris; pecah menjadi komponen fragmen bila mulai membesar.
- **Hindari Duplikasi**: Selalu impor ulang komponen bersama di `apps/frontend/src/components/shared/` dan `apps/frontend/src/components/ui/`.
- **Aset Gambar**: Gunakan penamaan `kebab-case` terstruktur di `apps/frontend/public/images/`, daftarkan di `apps/frontend/src/lib/media-assets.ts`, dan perbarui `apps/frontend/public/images/README.md`.
- **Responsif**: Pastikan setiap perubahan UI rapi di *desktop*, *tablet*, dan *mobile* tanpa *horizontal overflow*.
