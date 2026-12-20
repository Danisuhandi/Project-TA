"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_ITEMS, type DropdownItem, type NavItem } from "./nav-items";

interface DesktopNavProps {
  navRef: RefObject<HTMLElement | null>;
  openDropdown: string | null;
  setOpenDropdown: (
    value: string | null | ((prev: string | null) => string | null)
  ) => void;
  isNavItemActive: (href: string) => boolean;
  isChildActive: (parent: NavItem, child: DropdownItem) => boolean;
  isHeroOverlay?: boolean;
}

export function DesktopNav({
  navRef,
  openDropdown,
  setOpenDropdown,
  isNavItemActive,
  isChildActive,
  isHeroOverlay = false,
}: DesktopNavProps) {
  return (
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
              className={`group relative inline-flex h-10 items-center justify-center rounded-lg px-3.5 text-sm whitespace-nowrap transition-colors duration-200 ease-out active:scale-[0.98] ${
                isHeroOverlay
                  ? isActive
                    ? "font-semibold text-white"
                    : "font-medium text-white/85 hover:text-white"
                  : isActive
                    ? "font-semibold text-[#003696]"
                    : "font-medium text-slate-600 hover:text-slate-950"
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-3.5 bottom-1 left-3.5 h-[2px] origin-center rounded-full transition-transform duration-200 ease-out ${
                  isHeroOverlay ? "bg-white" : "bg-[#003696]"
                } ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-75"}`}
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
              className={`group relative inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-lg px-3.5 text-sm whitespace-nowrap transition-colors duration-200 ease-out active:scale-[0.98] ${
                isHeroOverlay
                  ? isActive || isOpen
                    ? "font-semibold text-white"
                    : "font-medium text-white/85 hover:text-white"
                  : isActive || isOpen
                    ? "font-semibold text-[#003696]"
                    : "font-medium text-slate-600 hover:text-slate-950"
              }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-out ${
                  isOpen ? "rotate-180" : ""
                } ${
                  isHeroOverlay
                    ? isActive || isOpen
                      ? "text-white"
                      : "text-white/75"
                    : isActive || isOpen
                      ? "text-[#003696]"
                      : "text-slate-500"
                }`}
                strokeWidth={1.9}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-3.5 bottom-1 left-3.5 h-[2px] origin-center rounded-full transition-transform duration-200 ease-out ${
                  isHeroOverlay ? "bg-white" : "bg-[#003696]"
                } ${isActive ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>

            {isOpen ? (
              <div className="absolute top-full right-0 z-50 w-52 pt-1.5">
                <div
                  role="menu"
                  aria-label={`Submenu ${item.label}`}
                  className="animate-fade-soft rounded-xl bg-white p-1.5 text-slate-900 shadow-[0_14px_34px_-10px_rgba(0,45,126,0.22)]"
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
                            ? "bg-blue-50 font-semibold text-[#003696]"
                            : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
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
  );
}
