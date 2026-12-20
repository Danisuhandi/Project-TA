"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { StaffRole } from "@spmb/shared";
import { logoutAction } from "@/actions/auth";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import type { AdminSectionKey } from "./admin-utils";

interface AdminSidebarProps {
  activeSection: AdminSectionKey;
  onSelectSection: (section: AdminSectionKey) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  user: {
    name: string;
    email: string;
    role: StaffRole;
  };
}

export function AdminSidebar({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  user,
}: AdminSidebarProps) {
  const isSuperadmin = user.role === "SUPERADMIN";

  const navItems: Array<{
    key: AdminSectionKey;
    label: string;
    icon: typeof LayoutDashboard;
    visible: boolean;
  }> = [
    {
      key: "overview",
      label: "Ringkasan",
      icon: LayoutDashboard,
      visible: true,
    },
    {
      key: "registrations",
      label: "Data Pendaftar",
      icon: Users,
      visible: true,
    },
    {
      key: "rbac",
      label: "Kelola Akses",
      icon: ShieldCheck,
      visible: isSuperadmin,
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#003696] text-white">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between gap-2 px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
            <Image
              src={MEDIA_ASSETS.brand.logo}
              alt="Logo SD My Dolphin"
              width={32}
              height={32}
              unoptimized
              className="h-full w-full object-contain"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-bold text-white">
              SPMB Admin
            </p>
            <p className="truncate text-[11px] text-sky-200">SD My Dolphin</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Tutup navigasi"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-sky-100 hover:bg-white/15 lg:hidden"
        >
          <X className="h-4.5 w-4.5" strokeWidth={2} />
        </button>
      </div>

      {/* Menu */}
      <nav aria-label="Menu Admin" className="flex-1 space-y-1 px-3 py-4">
        {navItems
          .filter((item) => item.visible)
          .map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  onSelectSection(item.key);
                  onCloseMobile();
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-white text-[#003696] shadow-xs"
                    : "text-blue-100 hover:bg-white/12 hover:text-white"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
      </nav>

      {/* Footer User & Actions */}
      <div className="space-y-2 border-t border-white/12 p-4">
        <div className="rounded-xl bg-white/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-bold text-white">{user.name}</p>
            <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-sky-100 uppercase">
              {isSuperadmin ? "Superadmin" : "Admin"}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-blue-100/80">
            {user.email}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2.5 text-xs font-semibold text-white transition hover:bg-white/18"
          >
            <span>Website</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>

          <form action={logoutAction} className="w-full">
            <button
              type="submit"
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2.5 text-xs font-semibold text-white transition hover:bg-rose-500/85"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Keluar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 w-64 max-w-[82vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
