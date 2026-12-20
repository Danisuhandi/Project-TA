# SPMB SD Swasta My Dolphin Christian School (Monorepo)

Monorepo full-stack untuk portal SPMB SD Swasta My Dolphin Christian School dengan arsitektur frontend & backend terpisah, siap dideploy ke **Vercel** dan terhubung ke **Neon** (Lakebase Postgres + Neon Object Storage).

## Struktur Monorepo

```text
├── apps/
│   ├── frontend/         # Frontend Next.js 16 (Vercel Root Directory: apps/frontend)
│   └── backend/          # Backend terpisah Hono (Vercel Root Directory: apps/backend)
├── packages/
│   ├── db/               # Prisma 7 + Neon Postgres (@vercel/functions attachDatabasePool)
│   ├── storage/          # Neon Object Storage (files-sdk/neon, bucket: uploads)
│   └── shared/           # Schema Zod, tipe domain SPMB & aturan upload bersama
├── neon.ts               # Neon IaC config (Postgres + Object Storage)
└── package.json          # npm workspaces root
```

## Menjalankan Secara Lokal

1. Install dependensi monorepo dan generate Prisma client:
   ```bash
   npm install
   npm run db:generate
   ```
2. Pastikan env Neon tersedia di `.env.local` (via `neon deploy` atau `neon env pull`), lalu sinkronisasi & seed database:
   ```bash
   npm run db:push
   npm run db:seed
   ```
3. Jalankan backend dan frontend di dua terminal:
   ```bash
   npm run dev:backend   # http://127.0.0.1:4000
   npm run dev:frontend  # http://localhost:3000
   ```
4. Build seluruh monorepo:
   ```bash
   npm run build
   ```

## Deploy ke Vercel (2 Project dari 1 Monorepo)

Buat 2 project di Vercel yang terhubung ke repository yang sama:

### 1. Backend API (`apps/backend`)
- **Root Directory**: `apps/backend`
- **Install Command**: `npm install --prefix ../..` (sudah diatur di `apps/backend/vercel.json`)
- **Build Command**: `npm run db:generate --prefix ../.. && npm run build`
- **Environment Variables**:
  - `DATABASE_URL` (Neon pooled URL)
  - `DATABASE_URL_UNPOOLED` (Neon direct URL)
  - `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`
  - `CORS_ORIGIN` (URL production frontend Vercel, contoh: `https://spmb-mydolphin.vercel.app`)

### 2. Frontend Web (`apps/frontend`)
- **Root Directory**: `apps/frontend`
- **Framework Preset**: Next.js
- **Install Command**: `npm install --prefix ../..` (sudah diatur di `apps/frontend/vercel.json`)
- **Build Command**: `npm run build`
- **Environment Variables**:
  - `API_BASE_URL` (URL production backend Vercel, contoh: `https://spmb-mydolphin-backend.vercel.app`)
  - `AUTH_SECRET` (secret acak 32+ byte untuk NextAuth v5)
