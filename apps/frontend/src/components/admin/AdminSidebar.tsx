"use client";

import { useLayoutEffect, useRef, useState } from "react";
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
import type { AdminSectionKey } from "./admin-utils";

interface AdminSidebarProps {
  activeSection: AdminSectionKey;
  onSelectSection: (section: AdminSectionKey) => void;
  rail: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  pendingCount: number;
  user: {
    name: string;
    email: string;
    role: StaffRole;
  };
}

function useActiveMarker(
  list: HTMLElement | null,
  activeSection: AdminSectionKey,
  rail: boolean
) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const marker = markerRef.current;
    if (!list || !marker) return;

    const place = () => {
      const current = list.querySelector<HTMLElement>(
        'button[aria-current="page"]'
      );
      marker.style.opacity = current ? "1" : "0";
      if (!current) return;
      marker.style.translate = `0 ${current.offsetTop}px`;
      marker.style.height = `${current.offsetHeight}px`;
    };

    place();
    const raf = requestAnimationFrame(() => {
      marker.dataset.ready = "true";
    });

    const observer = new ResizeObserver(place);
    for (const child of list.children) {
      if (child !== marker) observer.observe(child);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [list, activeSection, rail]);

  return markerRef;
}

export function AdminSidebar({
  activeSection,
  onSelectSection,
  rail,
  mobileOpen,
  onCloseMobile,
  pendingCount,
  user,
}: AdminSidebarProps) {
  const isSuperadmin = user.role === "SUPERADMIN";
  const [desktopList, setDesktopList] = useState<HTMLDivElement | null>(null);
  const desktopMarker = useActiveMarker(desktopList, activeSection, rail);

  const navItems: Array<{
    key: AdminSectionKey;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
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
      count: pendingCount > 0 ? pendingCount : undefined,
      visible: true,
    },
    {
      key: "rbac",
      label: "Kelola Akses",
      icon: ShieldCheck,
      visible: isSuperadmin,
    },
  ];

  const visibleItems = navItems.filter((item) => item.visible);

  return (
    <>
      {/* Desktop Floating White Sidebar Card */}
      <nav
        aria-label="Menu Admin"
        className={`my-4 ml-4 hidden min-h-0 shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-white py-4 shadow-xs transition-[width] duration-150 md:flex ${
          rail ? "w-16" : "w-60"
        }`}
      >
        {!rail ? (
          <div className="px-4 pb-3">
            <p className="text-xs font-semibold text-slate-900">
              SPMB TA 2027/2028
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {isSuperadmin ? "Akses Superadmin" : "Akses Admin"}
            </p>
          </div>
        ) : null}

        <div
          className={`border-b border-slate-100 ${rail ? "mx-2 mb-3" : "mx-3 mb-3"}`}
        />

        <div
          ref={setDesktopList}
          className={`relative min-h-0 flex-1 overflow-y-auto ${
            rail ? "px-1.5" : "px-3"
          }`}
        >
          <span
            ref={desktopMarker}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 rounded-lg bg-[#003696]/8 opacity-0 data-[ready=true]:transition-[translate,height] data-[ready=true]:duration-200 ${
              rail ? "inset-x-1.5" : "inset-x-3"
            }`}
          />

          {!rail ? (
            <p className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-slate-400">
              Menu Utama
            </p>
          ) : null}

          <div className="space-y-0.5">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  title={rail ? item.label : undefined}
                  aria-label={rail ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectSection(item.key)}
                  className={`relative flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg text-xs font-medium transition-colors hover:bg-slate-100/80 hover:text-slate-900 ${
                    rail ? "justify-center px-0" : "px-2.5 py-1.5"
                  } ${active ? "font-semibold text-[#003696]" : "text-slate-600"}`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                  {!rail ? (
                    <span className="truncate leading-tight">{item.label}</span>
                  ) : null}
                  {item.count !== undefined ? (
                    <span
                      className={`rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 tabular-nums ${
                        rail ? "absolute top-0.5 right-0.5" : "ml-auto"
                      }`}
                    >
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer from Right */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-dvh w-72 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-slate-100 px-4">
              <p className="text-sm font-bold text-slate-900">Menu Admin</p>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Tutup menu"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto p-3">
              {visibleItems.map((item) => {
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
                    className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#003696]/8 font-semibold text-[#003696]"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />
                    <span className="truncate">{item.label}</span>
                    {item.count !== undefined ? (
                      <span className="ml-auto rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800 tabular-nums">
                        {item.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 border-t border-slate-100 p-4">
              <div>
                <p className="truncate text-xs font-semibold text-slate-900">
                  {user.name}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {isSuperadmin ? "Superadmin" : "Admin"} · {user.email}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/"
                  target="_blank"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <span>Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <form action={logoutAction} className="w-full">
                  <button
                    type="submit"
                    className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-rose-50 text-xs font-medium text-rose-600 hover:bg-rose-100"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Keluar</span>
                  </button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
