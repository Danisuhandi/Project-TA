"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Building2,
  Compass,
  FileCheck2,
  LogIn,
  Menu,
  SearchCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Beranda", href: "/", icon: Compass },
  { label: "Profil", href: "/profil", icon: Building2 },
  { label: "Akademik", href: "/akademik", icon: BookOpen },
  { label: "Kesiswaan", href: "/kesiswaan", icon: Users },
  { label: "Alur & Syarat", href: "/#alur-syarat", icon: FileCheck2 },
  { label: "Daftar SPMB", href: "/#daftar-spmb", icon: UserPlus },
  { label: "Cek Status", href: "/#cek-status", icon: SearchCheck },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      setActiveHash(hash ? `/${hash}` : "");
    };

    const rafId = window.requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [pathname]);

  const isNavItemActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && activeHash === "";
    }
    if (href.startsWith("/#")) {
      return pathname === "/" && activeHash === href;
    }
    return pathname === href || (pathname?.startsWith(`${href}/`) ?? false);
  };

  return (
    <header className="sticky top-0 z-40 w-full overflow-hidden bg-gradient-to-r from-[#16286B] via-[#1B3180] to-[#13225C] text-white shadow-md">
      {/* Ornamen Pola Garis Geometris Tipis */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="navbar-geo-pattern"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 44 0 L 0 0 0 44"
              fill="none"
              stroke="white"
              strokeWidth="0.75"
            />
            <path
              d="M 0 44 L 44 0"
              fill="none"
              stroke="white"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#navbar-geo-pattern)" />
      </svg>

      <div className="relative z-10 mx-auto flex h-20 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Identitas Sekolah (Kiri) */}
        <Link
          href="/"
          onClick={() => setActiveHash("")}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
            <Image
              src="/images/P1RB.png"
              alt="Logo SD My Dolphin Christian School"
              width={36}
              height={36}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight tracking-wide text-white uppercase sm:text-base">
              SD MY DOLPHIN CHRISTIAN SCHOOL
            </p>
            <p className="mt-0.5 text-xs text-blue-200">Terakreditasi B</p>
          </div>
        </Link>

        {/* Menu Kapsul Tengah (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#0D1846]/80 px-2 py-1.5 backdrop-blur-sm lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() =>
                  setActiveHash(item.href.startsWith("/#") ? item.href : "")
                }
                className={
                  isActive
                    ? "relative inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-white whitespace-nowrap transition-colors"
                    : "relative inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium text-blue-100/85 whitespace-nowrap transition-colors hover:bg-white/10 hover:text-white"
                }
              >
                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0.5 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-sky-300 transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Aksi Kanan & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:inline-flex"
          >
            <LogIn className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Login Staf</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Navigasi Mobile */}
      {mobileMenuOpen ? (
        <div className="relative z-10 border-t border-white/15 bg-[#101E54] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = isNavItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHash(item.href.startsWith("/#") ? item.href : "");
                    setMobileMenuOpen(false);
                  }}
                  className={
                    isActive
                      ? "flex items-center gap-2.5 rounded-lg bg-white/15 px-3.5 py-2.5 text-sm font-semibold text-white"
                      : "flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium text-blue-100 hover:bg-white/10 hover:text-white"
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <LogIn className="h-4 w-4" strokeWidth={1.75} />
                <span>Login Staf</span>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
