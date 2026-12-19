"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
  tabKey: string;
}

interface NavItem {
  label: string;
  href: string;
  defaultTab?: string;
  children?: readonly DropdownItem[];
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    href: "/profil",
    defaultTab: "visi-misi",
    children: [
      { label: "Visi Misi", href: "/profil?tab=visi-misi", tabKey: "visi-misi" },
      {
        label: "Struktur Organisasi",
        href: "/profil?tab=struktur",
        tabKey: "struktur",
      },
      {
        label: "Dewan Guru",
        href: "/profil?tab=guru-staff",
        tabKey: "guru-staff",
      },
      {
        label: "Identitas Sekolah",
        href: "/profil?tab=identitas",
        tabKey: "identitas",
      },
      { label: "Fasilitas", href: "/profil?tab=fasilitas", tabKey: "fasilitas" },
    ],
  },
  { label: "Akademik", href: "/akademik" },
  {
    label: "Kesiswaan",
    href: "/kesiswaan",
    defaultTab: "tata-tertib",
    children: [
      {
        label: "Tata Tertib",
        href: "/kesiswaan?tab=tata-tertib",
        tabKey: "tata-tertib",
      },
      {
        label: "Prestasi",
        href: "/kesiswaan?tab=prestasi",
        tabKey: "prestasi",
      },
      {
        label: "Karakter 5S",
        href: "/kesiswaan?tab=karakter",
        tabKey: "karakter",
      },
      {
        label: "Ekstrakurikuler",
        href: "/kesiswaan?tab=ekskul",
        tabKey: "ekskul",
      },
    ],
  },
  {
    label: "SPMB",
    href: "/spmb",
    defaultTab: "alur-syarat",
    children: [
      {
        label: "Alur & Syarat",
        href: "/spmb?tab=alur-syarat",
        tabKey: "alur-syarat",
      },
      { label: "Daftar SPMB", href: "/spmb?tab=daftar", tabKey: "daftar" },
      { label: "Cek Status", href: "/spmb?tab=cek-status", tabKey: "cek-status" },
    ],
  },
];

function NavbarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTabParam = searchParams.get("tab");

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || (pathname?.startsWith(`${href}/`) ?? false);
  };

  const isChildActive = (parent: NavItem, child: DropdownItem) => {
    if (!isNavItemActive(parent.href)) return false;
    const activeTab = currentTabParam ?? parent.defaultTab;
    return activeTab === child.tabKey;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/90 bg-white text-zinc-950">
      <div className="mx-auto flex h-18 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Identitas Sekolah: Logo Transparan Tanpa Kotak + Teks Relevan */}
        <Link
          href="/"
          onClick={() => {
            setOpenDropdown(null);
            setMobileMenuOpen(false);
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <Image
            src="/images/P1RB.png"
            alt="Logo SD My Dolphin Christian School"
            width={42}
            height={42}
            unoptimized
            priority
            className="h-10 w-10 shrink-0 object-contain transition-transform duration-200 ease-out group-hover:scale-105"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight tracking-tight text-zinc-950 transition-colors duration-200 group-hover:text-zinc-700 sm:text-[15px]">
              SD My Dolphin Christian School
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-500">
              Terakreditasi B, Bandar Lampung
            </p>
          </div>
        </Link>

        {/* Navigasi Utama Desktop: Header Button + Dropdown Konsisten */}
        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.href);

            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenDropdown(null)}
                  className={`group relative inline-flex h-10 items-center justify-center rounded-lg px-3.5 text-sm whitespace-nowrap transition-[color,background-color,transform] duration-200 ease-out active:scale-[0.97] ${
                    isActive
                      ? "font-semibold text-zinc-950"
                      : "font-medium text-zinc-600 hover:bg-zinc-100/90 hover:text-zinc-950"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-3 bottom-1 left-3 h-[2px] origin-center rounded-full bg-zinc-900 transition-transform duration-200 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-75"
                    }`}
                  />
                </Link>
              );
            }

            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === item.label ? null : item.label
                    )
                  }
                  className={`group relative inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-lg px-3.5 text-sm whitespace-nowrap transition-[color,background-color,transform] duration-200 ease-out active:scale-[0.97] ${
                    isActive || isOpen
                      ? "bg-zinc-100/80 font-semibold text-zinc-950"
                      : "font-medium text-zinc-600 hover:bg-zinc-100/90 hover:text-zinc-950"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 ease-out ${
                      isOpen ? "rotate-180 text-zinc-900" : ""
                    }`}
                    strokeWidth={1.9}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-3 bottom-1 left-3 h-[2px] origin-center rounded-full bg-zinc-900 transition-transform duration-200 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>

                {isOpen ? (
                  <div className="absolute top-full right-0 z-50 w-52 pt-1.5">
                    <div
                      role="menu"
                      aria-label={`Submenu ${item.label}`}
                      className="animate-fade-soft rounded-xl border border-zinc-200/90 bg-white p-1.5 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.16)]"
                    >
                      {item.children.map((child) => {
                        const childActive = isChildActive(item, child);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                              childActive
                                ? "bg-zinc-100 font-semibold text-zinc-950"
                                : "font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                            }`}
                          >
                            <span>{child.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-[color,background-color,transform] duration-150 hover:bg-zinc-100 hover:text-zinc-950 active:scale-95 lg:hidden"
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-4.5 w-4.5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-4.5 w-4.5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Dropdown Navigasi Mobile */}
      {mobileMenuOpen ? (
        <div className="animate-fade-soft border-t border-zinc-200/80 bg-white px-4 py-3 shadow-sm lg:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href);

              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                      isActive
                        ? "bg-zinc-100 font-semibold text-zinc-950"
                        : "font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isExpanded =
                mobileExpanded === item.label ||
                (mobileExpanded === null && isActive);

              return (
                <div key={item.href} className="rounded-lg">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === item.label ? "" : item.label
                      )
                    }
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                      isActive
                        ? "bg-zinc-100 font-semibold text-zinc-950"
                        : "font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-zinc-900" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {isExpanded ? (
                    <div className="mt-1 ml-3 flex flex-col space-y-0.5 border-l border-zinc-200 pl-3">
                      {item.children.map((child) => {
                        const childActive = isChildActive(item, child);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                              childActive
                                ? "bg-zinc-100 font-semibold text-zinc-950"
                                : "font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                            }`}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 h-18 w-full border-b border-zinc-200/90 bg-white" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}
