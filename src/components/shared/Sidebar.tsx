"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  FileSpreadsheet,
  LayoutDashboard,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface SidebarItem {
  label: string;
  href: string;
  icon: "dashboard" | "users" | "chatbot" | "laporan";
}

const iconMap = {
  dashboard: LayoutDashboard,
  users: Users,
  chatbot: Bot,
  laporan: FileSpreadsheet,
};

interface SidebarProps {
  title: string;
  items: SidebarItem[];
}

export function Sidebar({ title, items }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:min-h-[calc(100vh-6.25rem)] lg:w-64 lg:border-b-0 lg:border-r print:hidden">
      <div className="p-4">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </p>
        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" &&
                item.href !== "/kepala-sekolah" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-blue-900"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
