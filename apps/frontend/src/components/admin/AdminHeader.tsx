"use client";

import { Download, Menu, RefreshCw, Search, Shield } from "lucide-react";
import type { StaffRole } from "@spmb/shared";
import type { AdminSectionKey } from "./admin-utils";

const SECTION_META: Record<
  AdminSectionKey,
  { title: string; subtitle: string }
> = {
  overview: {
    title: "Ringkasan SPMB",
    subtitle: "Pantauan pendaftaran & verifikasi berkas",
  },
  registrations: {
    title: "Data Pendaftar",
    subtitle: "Kelola & verifikasi calon peserta didik",
  },
  rbac: {
    title: "Kelola Akses",
    subtitle: "Kontrol akun Superadmin & Admin",
  },
};

interface AdminHeaderProps {
  activeSection: AdminSectionKey;
  role: StaffRole;
  quickSearch: string;
  isRefreshing: boolean;
  isExporting: boolean;
  onQuickSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  onRefresh: () => void;
  onExportExcel: () => void;
}

export function AdminHeader({
  activeSection,
  role,
  quickSearch,
  isRefreshing,
  isExporting,
  onQuickSearchChange,
  onOpenMobileMenu,
  onRefresh,
  onExportExcel,
}: AdminHeaderProps) {
  const meta = SECTION_META[activeSection];

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b border-slate-200/75 bg-white/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-2xs transition hover:bg-slate-50 lg:hidden"
        >
          <Menu className="h-4.5 w-4.5" strokeWidth={2} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base leading-tight font-extrabold tracking-tight text-slate-900 sm:text-lg">
            {meta.title}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Quick Search Jump (Desktop) */}
        {activeSection === "overview" ? (
          <div className="relative hidden w-56 xl:block">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              strokeWidth={2.2}
            />
            <input
              type="search"
              value={quickSearch}
              onChange={(e) => onQuickSearchChange(e.target.value)}
              placeholder="Cari siswa / no. reg..."
              className="h-9 w-full rounded-xl border border-slate-200/80 bg-[#F4F7FC] pr-3 pl-8.5 text-xs text-slate-900 placeholder:text-slate-400 transition focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
            />
          </div>
        ) : null}

        {activeSection !== "rbac" ? (
          <button
            type="button"
            onClick={onExportExcel}
            disabled={isExporting}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#003696] to-[#0B4EC2] px-3 text-xs font-bold text-white shadow-[0_6px_16px_-8px_rgba(0,54,150,0.7)] transition hover:brightness-110 disabled:opacity-60 sm:px-3.5"
          >
            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span className="hidden sm:inline">
              {isExporting ? "Menyiapkan..." : "Export Excel"}
            </span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Muat ulang data"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 shadow-2xs transition hover:border-[#003696]/30 hover:text-[#003696] disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            strokeWidth={2}
          />
        </button>

        <span
          className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold md:inline-flex ${
            role === "SUPERADMIN"
              ? "border-[#003696]/20 bg-[#003696]/8 text-[#003696]"
              : "border-sky-200 bg-sky-50 text-sky-700"
          }`}
        >
          <Shield className="h-3.5 w-3.5" strokeWidth={2.2} />
          <span>{role === "SUPERADMIN" ? "Superadmin" : "Admin"}</span>
        </span>
      </div>
    </header>
  );
}
