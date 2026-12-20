"use client";

import Image from "next/image";
import { Download, Menu, PanelLeft, RefreshCw } from "lucide-react";
import type { StaffRole } from "@spmb/shared";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import { AdminUserMenu } from "./AdminUserMenu";
import type { AdminSectionKey } from "./admin-utils";

interface AdminHeaderProps {
  activeSection: AdminSectionKey;
  rail: boolean;
  isRefreshing: boolean;
  isExporting: boolean;
  user: {
    name: string;
    email: string;
    role: StaffRole;
  };
  onToggleRail: () => void;
  onOpenMobileMenu: () => void;
  onRefresh: () => void;
  onExportExcel: () => void;
}

export function AdminHeader({
  activeSection,
  rail,
  isRefreshing,
  isExporting,
  user,
  onToggleRail,
  onOpenMobileMenu,
  onRefresh,
  onExportExcel,
}: AdminHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center border-b border-slate-200/80 bg-white px-4">
      <div className="flex w-full items-center gap-3">
        <button
          type="button"
          onClick={onToggleRail}
          aria-label={rail ? "Lebarkan navigasi" : "Ciutkan navigasi"}
          title={rail ? "Lebarkan navigasi" : "Ciutkan navigasi"}
          aria-expanded={!rail}
          className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 md:inline-flex"
        >
          <PanelLeft className="h-4.5 w-4.5" strokeWidth={2} />
        </button>

        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-1">
            <Image
              src={MEDIA_ASSETS.brand.logo}
              alt="Logo SD My Dolphin"
              width={28}
              height={28}
              unoptimized
              className="h-full w-full object-contain"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-bold text-slate-900">
              SPMB My Dolphin
            </p>
            <p className="hidden truncate text-[11px] text-slate-500 sm:block">
              Panel Panitia Penerimaan
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {activeSection !== "rbac" ? (
            <button
              type="button"
              onClick={onExportExcel}
              disabled={isExporting}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#003696] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#002875] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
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
            title="Muat ulang data"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              strokeWidth={2}
            />
          </button>

          <div className="hidden md:block">
            <AdminUserMenu user={user} />
          </div>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka menu navigasi"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
          >
            <Menu className="h-4.5 w-4.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
