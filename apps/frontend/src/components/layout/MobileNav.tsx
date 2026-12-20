"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_ITEMS, type DropdownItem, type NavItem } from "./nav-items";

interface MobileNavProps {
  mobileExpanded: string | null;
  setMobileExpanded: (
    value: string | null | ((prev: string | null) => string | null)
  ) => void;
  onCloseMenu: () => void;
  isNavItemActive: (href: string) => boolean;
  isChildActive: (parent: NavItem, child: DropdownItem) => boolean;
}

export function MobileNav({
  mobileExpanded,
  setMobileExpanded,
  onCloseMenu,
  isNavItemActive,
  isChildActive,
}: MobileNavProps) {
  return (
    <div className="animate-fade-soft max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white/98 px-4 py-3 text-slate-900 shadow-lg backdrop-blur-md lg:hidden">
      <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = isNavItemActive(item.href);

          if (!item.children) {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMenu}
                className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-blue-50 font-semibold text-[#003696]"
                    : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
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
            <div key={item.href} className="rounded-xl">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setMobileExpanded((prev) =>
                    prev === item.label ? "" : item.label
                  )
                }
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-blue-50 font-semibold text-[#003696]"
                    : "font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                    isExpanded ? "rotate-180 text-[#003696]" : ""
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              {isExpanded ? (
                <div className="mt-1 ml-3 flex flex-col space-y-0.5 border-l-2 border-blue-100 pl-3">
                  {item.children.map((child) => {
                    const childActive = isChildActive(item, child);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onCloseMenu}
                        className={`rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                          childActive
                            ? "bg-blue-50 font-semibold text-[#003696]"
                            : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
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
  );
}
