"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import type { DropdownItem, NavItem } from "./nav-items";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import { AnnouncementBanner } from "./AnnouncementBanner";

interface NavbarProps {
  variant?: "default" | "hero";
}

function NavbarInner({ variant = "default" }: NavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTabParam = searchParams.get("tab");

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const isHeroMode = variant === "hero";
  const isHeroOverlay = isHeroMode && !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={`z-40 w-full transition-all duration-300 ${
        isHeroMode ? "fixed inset-x-0 top-0" : "sticky top-0"
      } ${
        isHeroOverlay
          ? "bg-gradient-to-b from-[#002366]/60 via-[#002D7E]/20 to-transparent text-white"
          : "bg-white/95 text-slate-900 shadow-[0_6px_24px_-14px_rgba(0,45,126,0.18)] backdrop-blur-md"
      }`}
    >
      <AnnouncementBanner />
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-3 px-4 sm:h-20 sm:gap-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setOpenDropdown(null);
            setMobileMenuOpen(false);
          }}
          className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-none sm:gap-3"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1 transition-all duration-200 group-hover:scale-105 sm:h-11 sm:w-11 ${
              isHeroOverlay
                ? "bg-white/95 shadow-[0_4px_14px_rgba(0,22,68,0.28)]"
                : "bg-blue-50/80"
            }`}
          >
            <Image
              src={MEDIA_ASSETS.brand.logo}
              alt="Logo SD My Dolphin Christian School"
              width={40}
              height={40}
              priority
              className="h-7 w-7 object-contain sm:h-9 sm:w-9"
            />
          </span>
          <div className="min-w-0">
            <p
              className={`truncate text-[13px] leading-tight font-bold tracking-tight transition-colors duration-200 sm:text-[15px] ${
                isHeroOverlay
                  ? "text-white drop-shadow-[0_1px_8px_rgba(0,22,68,0.45)] group-hover:text-sky-100"
                  : "text-slate-950 group-hover:text-[#003696]"
              }`}
            >
              SD My Dolphin Christian School
            </p>
            <p
              className={`mt-0.5 truncate text-[11px] font-medium sm:text-xs ${
                isHeroOverlay
                  ? "text-sky-100/95 drop-shadow-[0_1px_6px_rgba(0,22,68,0.45)]"
                  : "text-slate-500"
              }`}
            >
              Terakreditasi B, Bandar Lampung
            </p>
          </div>
        </Link>

        <DesktopNav
          navRef={navRef}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          isNavItemActive={isNavItemActive}
          isChildActive={isChildActive}
          isHeroOverlay={isHeroOverlay}
        />

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all duration-150 active:scale-95 lg:hidden ${
            isHeroOverlay
              ? "bg-[#002266]/45 text-white backdrop-blur-md hover:bg-[#002266]/70"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950"
          }`}
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-4.5 w-4.5" strokeWidth={1.85} />
          ) : (
            <Menu className="h-4.5 w-4.5" strokeWidth={1.85} />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <MobileNav
          mobileExpanded={mobileExpanded}
          setMobileExpanded={setMobileExpanded}
          onCloseMenu={() => setMobileMenuOpen(false)}
          isNavItemActive={isNavItemActive}
          isChildActive={isChildActive}
        />
      ) : null}
    </header>
  );
}

export function Navbar({ variant = "default" }: NavbarProps) {
  return (
    <Suspense
      fallback={
        <header
          className={
            variant === "hero"
              ? "fixed inset-x-0 top-0 z-40 h-16 w-full bg-transparent sm:h-20"
              : "sticky top-0 z-40 h-16 w-full bg-white shadow-xs sm:h-20"
          }
        />
      }
    >
      <NavbarInner variant={variant} />
    </Suspense>
  );
}
