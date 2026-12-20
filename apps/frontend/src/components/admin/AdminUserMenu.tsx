"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import type { StaffRole } from "@spmb/shared";
import { logoutAction } from "@/actions/auth";

interface AdminUserMenuProps {
  user: {
    name: string;
    email: string;
    role: StaffRole;
  };
  align?: "end" | "start";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AdminUserMenu({ user, align = "end" }: AdminUserMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const roleLabel = user.role === "SUPERADMIN" ? "Superadmin" : "Admin SPMB";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={`Menu akun ${user.name}`}
        title={user.name}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#003696] text-xs font-bold text-white transition-colors hover:bg-[#002875]"
      >
        {getInitials(user.name)}
      </button>

      {open ? (
        <div
          className={`absolute z-50 mt-2 w-56 rounded-xl bg-white p-1.5 shadow-md ring-1 ring-slate-900/10 ${
            align === "end" ? "right-0" : "left-0"
          }`}
        >
          <div className="px-2.5 py-2">
            <p className="truncate text-xs font-semibold text-slate-900">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-500">
              {roleLabel} · {user.email}
            </p>
          </div>

          <div className="my-1 h-px bg-slate-100" />

          <Link
            href="/"
            target="_blank"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            <span>Buka Website Publik</span>
          </Link>

          <form action={logoutAction} className="w-full">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Keluar</span>
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
