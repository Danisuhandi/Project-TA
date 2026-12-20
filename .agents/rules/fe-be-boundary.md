---
description: Aturan pemisahan Frontend dan Backend serta kewajiban menggunakan skill relevan jika menyentuh backend.
---

# Aturan Isolasi Frontend & Backend

1. **Pekerjaan UI / Frontend**: Hanya ubah file di dalam `apps/frontend/` (kecuali `apps/frontend/src/app/api/**` dan `proxy-api.ts`). Jangan menyentuh `apps/backend/`, `packages/db/`, `packages/storage/`, `packages/shared/`, atau `neon.ts`.
2. **Pekerjaan Minor**: Jangan mengubah kode backend, skema database, atau konfigurasi server jika tidak benar-benar dibutuhkan.
3. **Jika Backend Harus Diubah**: Wajib membaca dan mengikuti skill yang relevan terlebih dahulu (`neon-postgres`, `neon-object-storage`, `neon-auth`, `neon-functions`, atau `neon`) sebelum memodifikasi kode backend.
4. **Verifikasi Terfokus**: Untuk perubahan UI/FE saja, cukup gunakan `npm run lint` dan `npm run build:frontend`.
