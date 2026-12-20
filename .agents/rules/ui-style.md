---
description: Standar ringkas desain UI, komponen, performa, dan keamanan SPMB SD My Dolphin.
---

# Standar UI, Komponen & Kualitas

## 1. Warna & Permukaan
- Primer: Royal Blue `#003696` (hover `#002875`). Latar: `#F5F7FB` (publik) dan `#F8FAFC` (admin).
- Kartu: `rounded-2xl border border-slate-200/80 bg-white shadow-xs`.
- Dilarang memakai warna navy lama (`#16265C`, `#13286E`, `#0F1E4A`, `#1B347A`) atau `#FAFAFB`.

## 2. Minimalis & Anti-Slop
- Sub-halaman publik memakai `PageSectionHeader` tipografi bersih (tanpa header pita biru).
- Dilarang menambah garis warna atas kartu, dot dekoratif/online palsu, ikon `Sparkles`, blob blur, gradien mencolok, atau chip demo di produksi.
- Jangan duplikasi info (badge role cukup sekali; field opsional kosong tidak ditampilkan sebagai kotak `-`).
- Kartu statistik memakai satu nada ikon konsisten (`bg-[#003696]/10 text-[#003696]`).

## 3. Komponen & Layout Admin
- Layout T-shape: top bar `h-14`, sidebar floating putih collapsible (`w-60` ↔ `w-16`), konten `w-full` tanpa `mx-auto max-w` agar jarak seragam `16px` (`p-4`, `gap-4`, `my-4 ml-4`).
- Dilarang memakai dialog/kontrol native browser (`window.alert`, `window.confirm`, `window.prompt`, `<select>`, atau checkbox/radio bawaan) di admin maupun halaman publik; wajib pakai `ConfirmDialog`, `CustomSelect`/`AdminSelect`, `ToggleSwitch`, dan `CustomCheckbox`.
- Avatar profil & seluruh tombol khusus ikon wajib bulat (`rounded-full`) tanpa border/stroke.

## 4. Modularitas, Performa & Keamanan
- Jaga file komponen < 200–300 baris, reuse `ui/` & `shared/`, aset `kebab-case` terdaftar di `media-assets.ts`, responsif tanpa horizontal overflow.
- Dilarang splash screen blocking atau `opacity-0` sebelum hidrasi; muat `xlsx`, `ChatbotPanel`, dan modal berat secara `dynamic` / on-demand.
- Pertahankan security headers (`next.config.ts`), rate limiter API publik, error boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`), dan isolasi backend privat.
