"use client";

import { Download, Menu, RefreshCw, Shield } from "lucide-react";
import type { StaffRole } from "@spmb/shared";
import type { AdminSectionKey } from "./admin-utils";

const SECTION_TITLES: Record<AdminSectionKey, string> = {
  overview: "Ringkasan SPMB",
  registrations: "Data Pendaftar",
  rbac: "Kelola Akses (RBAC)",
};

interface AdminHeaderProps {
  activeSection: AdminSectionKey;
  role: StaffRole;
  isRefreshing: boolean;
  isExporting: boolean;
  onOpenMobileMenu: () => void;
  onRefresh: () => void;
  onExportExcel: () => void;
}

export function AdminHeader({
  activeSection,
  role,
  isRefreshing,
  isExporting,
  onOpenMobileMenu,
  onRefresh,
  onExportExcel,
}: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 lg:hidden"
        >
          <Menu className="h-4.5 w-4.5" strokeWidth={2} />
        </button>

        <h1 className="truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
          {SECTION_TITLES[activeSection]}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {activeSection !== "rbac" ? (
          <button
            type="button"
            onClick={onExportExcel}
            disabled={isExporting}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-3 text-xs font-bold text-white transition hover:bg-[#002875] disabled:opacity-60 sm:px-3.5"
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
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            strokeWidth={2}
          />
        </button>

        <span
          className={`hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold sm:inline-flex ${
            role === "SUPERADMIN"
              ? "bg-[#003696]/10 text-[#003696]"
              : "bg-sky-50 text-sky-700"
          }`}
        >
          <Shield className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{role === "SUPERADMIN" ? "Superadmin" : "Admin"}</span>
        </span>
      </div>
    </header>
  );
}
