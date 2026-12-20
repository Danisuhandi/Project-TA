"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffRole,
} from "@spmb/shared";
import { OverviewRecentTable } from "./OverviewRecentTable";
import { StatusDonutChart } from "./StatusDonutChart";

interface AdminOverviewViewProps {
  userName: string;
  role: StaffRole;
  stats: AdminOverviewStats;
  recentRegistrations: AdminRegistrationListItem[];
  onViewAll: (status?: "" | RegistrationStatusCode) => void;
  onSelectRegistration: (id: string) => void;
  onOpenRbac: () => void;
}

export function AdminOverviewView({
  userName,
  role,
  stats,
  recentRegistrations,
  onViewAll,
  onSelectRegistration,
  onOpenRbac,
}: AdminOverviewViewProps) {
  const kpiCards: Array<{
    label: string;
    value: number;
    tag: string;
    filter: "" | RegistrationStatusCode;
    icon: typeof Users;
    topBar: string;
    iconBg: string;
  }> = [
    {
      label: "Total Pendaftar",
      value: stats.total,
      tag: "TA 2027/2028",
      filter: "",
      icon: Users,
      topBar: "from-[#003696] to-sky-500",
      iconBg: "bg-[#003696]/10 text-[#003696]",
    },
    {
      label: "Menunggu Verifikasi",
      value: stats.menungguVerifikasi,
      tag: "Perlu cek",
      filter: "MENUNGGU_VERIFIKASI",
      icon: Clock,
      topBar: "from-amber-400 to-amber-500",
      iconBg: "bg-amber-50 text-amber-600",
    },
    {
      label: "Perlu Revisi",
      value: stats.perluRevisi,
      tag: "Berkas ulang",
      filter: "PERLU_REVISI_BERKAS",
      icon: AlertTriangle,
      topBar: "from-rose-400 to-rose-500",
      iconBg: "bg-rose-50 text-rose-600",
    },
    {
      label: "Diterima",
      value: stats.diterima,
      tag: "Terverifikasi",
      filter: "DITERIMA",
      icon: CheckCircle2,
      topBar: "from-emerald-400 to-emerald-500",
      iconBg: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Command Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#003696] via-[#0645B4] to-[#00276E] px-5 py-5 text-white shadow-[0_14px_34px_-18px_rgba(0,54,150,0.65)] sm:px-6 sm:py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-sky-300/18 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-amber-300/10 blur-3xl"
        />

        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-0.5 text-[11px] font-semibold text-sky-100 ring-1 ring-white/20">
              <Sparkles className="h-3 w-3 text-amber-300" />
              <span>SPMB TA 2027/2028 • Aktif</span>
            </span>
            <h2 className="mt-2 truncate text-lg font-extrabold tracking-tight sm:text-xl">
              Selamat datang, {userName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onViewAll("")}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-extrabold text-[#003696] shadow-sm transition hover:bg-sky-50"
            >
              <span>Kelola Pendaftar</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            </button>

            <Link
              href="/daftar"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/18"
            >
              <span>Form Publik</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Interactive KPI Stat Cards */}
      <section className="grid grid-cols-2 gap-3.5 sm:gap-4 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onViewAll(card.filter)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/75 bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_-18px_rgba(0,54,150,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#003696]/30 hover:shadow-[0_16px_32px_-16px_rgba(0,54,150,0.24)] sm:p-5"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.topBar}`}
              />
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.1} />
                </span>
                <span className="rounded-full bg-slate-100/90 px-2 py-0.5 text-[10px] font-semibold text-slate-500 transition-colors group-hover:bg-[#003696]/10 group-hover:text-[#003696]">
                  {card.tag}
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-2xl leading-none font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    {card.value}
                  </p>
                  <p className="mt-1.5 truncate text-xs font-medium text-slate-500">
                    {card.label}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#003696]" />
              </div>
            </button>
          );
        })}
      </section>

      {/* Balanced 12-Col Bento Main Area */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <OverviewRecentTable
          recentRegistrations={recentRegistrations}
          onViewAll={() => onViewAll("")}
          onSelectRegistration={onSelectRegistration}
        />

        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/75 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-18px_rgba(0,54,150,0.14)] xl:col-span-4">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                Distribusi Status
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                Real-time
              </span>
            </div>

            <StatusDonutChart stats={stats} />
          </div>

          <div
            onClick={role === "SUPERADMIN" ? onOpenRbac : undefined}
            className={`flex items-center justify-between gap-3 rounded-xl border border-[#003696]/15 bg-gradient-to-r from-[#F4F7FE] to-sky-50/70 p-3.5 ${
              role === "SUPERADMIN"
                ? "cursor-pointer transition hover:border-[#003696]/35"
                : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003696] text-white shadow-xs">
                <ShieldCheck className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Akses RBAC Aktif
                </p>
                <p className="text-[11px] text-slate-500">
                  1 Superadmin • 1 Admin
                </p>
              </div>
            </div>

            <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-[#003696] shadow-2xs ring-1 ring-slate-200/80 tabular-nums">
              {stats.activeStaff}/{stats.totalStaff}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
