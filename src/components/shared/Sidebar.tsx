"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Home,
  LayoutDashboard,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface SidebarItem {
  label: string;
  href: string;
  icon:
    | "home"
    | "dashboard"
    | "biodata"
    | "berkas"
    | "users"
    | "chatbot"
    | "laporan";
}

const iconMap = {
  home: Home,
  dashboard: LayoutDashboard,
  biodata: ClipboardCheck,
  berkas: FileText,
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
    <aside className="w-full shrink-0 border-b border-sky-100 bg-white lg:min-h-[calc(100vh-4rem)] lg:w-64 lg:border-b-0 lg:border-r">
      <div className="p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-blue-600">
          {title}
        </p>
        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                item.href !== "/admin" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-sky-50 hover:text-blue-700"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
