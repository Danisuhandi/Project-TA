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
import { getInitials, type AdminSectionKey } from "./admin-utils";

interface AdminSidebarProps {
  activeSection: AdminSectionKey;
  onSelectSection: (section: AdminSectionKey) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  pendingCount: number;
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
  pendingCount,
  user,
}: AdminSidebarProps) {
  const isSuperadmin = user.role === "SUPERADMIN";

  const navItems: Array<{
    key: AdminSectionKey;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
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
      badge: pendingCount > 0 ? pendingCount : undefined,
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
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#003696] via-[#002B7A] to-[#001D54] text-white">
      {/* Subtle Decorative Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl"
      />

      {/* Brand Header */}
      <div className="relative flex h-[72px] items-center justify-between gap-2 border-b border-white/10 px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md ring-2 ring-white/20">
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
            <p className="truncate text-sm leading-tight font-extrabold tracking-tight text-white">
              My Dolphin
            </p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              <p className="truncate text-[11px] font-medium text-sky-200/90">
                SPMB 2027/2028
              </p>
            </div>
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

      {/* Navigation */}
      <div className="relative flex-1 overflow-y-auto px-3.5 py-5">
        <p className="mb-2.5 px-3 text-[10px] font-bold tracking-[0.14em] text-sky-200/65 uppercase">
          Menu Utama
        </p>

        <nav aria-label="Menu Admin" className="space-y-1.5">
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
                  className={`group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                    active
                      ? "bg-white text-[#003696] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)]"
                      : "text-blue-100/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        active
                          ? "bg-[#003696]/10 text-[#003696]"
                          : "bg-white/8 text-sky-200 group-hover:bg-white/14 group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.1} />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.badge !== undefined ? (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                        active
                          ? "bg-amber-100 text-amber-800"
                          : "bg-amber-400 text-[#00205E]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
        </nav>
      </div>

      {/* Footer User Profile & Quick Actions */}
      <div className="relative space-y-2.5 border-t border-white/10 bg-black/10 p-4">
        <div className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/8 p-2.5 backdrop-blur-xs">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-300 to-blue-100 text-xs font-extrabold text-[#002B7A] shadow-xs">
            {getInitials(user.name)}
            <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#002466]" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white">{user.name}</p>
            <p className="truncate text-[10px] font-medium text-sky-200/80">
              {isSuperadmin ? "Superadmin" : "Admin SPMB"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/8 px-2.5 text-xs font-semibold text-blue-50 transition hover:bg-white/16 hover:text-white"
          >
            <span>Website</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>

          <form action={logoutAction} className="w-full">
            <button
              type="submit"
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/8 px-2.5 text-xs font-semibold text-blue-50 transition hover:border-rose-400/50 hover:bg-rose-500/85 hover:text-white"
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
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-64 max-w-[82vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
