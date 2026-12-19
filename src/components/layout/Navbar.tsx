"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/profil" },
  { label: "Akademik", href: "/akademik" },
  { label: "Kesiswaan", href: "/kesiswaan" },
  { label: "SPMB", href: "/spmb" },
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
    if (href === "/spmb") {
      return pathname?.startsWith("/spmb") ?? false;
    }
    return pathname === href || (pathname?.startsWith(`${href}/`) ?? false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/90 text-zinc-950 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-18 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Identitas Sekolah (Logo Transparan Tanpa Kotak + Teks Relevan) */}
        <Link
          href="/"
          onClick={() => {
            setActiveHash("");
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
            className="h-10 w-10 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight tracking-tight text-zinc-950 sm:text-[15px]">
              SD My Dolphin Christian School
            </p>
            <p className="mt-0.5 text-xs font-medium text-zinc-500">
              Terakreditasi B, Bandar Lampung
            </p>
          </div>
        </Link>

        {/* Navigasi Utama Desktop (Tanpa Ikon, Gaya Shadcn Studio) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHash("")}
                className={
                  isActive
                    ? "rounded-lg bg-white px-4 py-1.5 text-sm font-semibold text-zinc-950 whitespace-nowrap shadow-[0_1px_2px_rgba(15,23,42,0.08)] ring-1 ring-zinc-950/6 transition-all"
                    : "rounded-lg px-4 py-1.5 text-sm font-medium text-zinc-600 whitespace-nowrap transition-colors hover:bg-white/60 hover:text-zinc-950"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors hover:bg-zinc-50 hover:text-zinc-950 lg:hidden"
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

      {/* Dropdown Navigasi Mobile (Tanpa Ikon) */}
      {mobileMenuOpen ? (
        <div className="border-t border-zinc-200/80 bg-white px-4 py-3 shadow-lg lg:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHash("");
                    setMobileMenuOpen(false);
                  }}
                  className={
                    isActive
                      ? "rounded-lg bg-zinc-900 px-3.5 py-2.5 text-sm font-semibold text-white"
                      : "rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
