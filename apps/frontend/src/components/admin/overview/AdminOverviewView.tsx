"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Users,
} from "lucide-react";
import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  PublicSiteSettings,
  RegistrationStatusCode,
} from "@spmb/shared";
import { AdminPageBanner } from "../layout/AdminPageBanner";
import { OverviewRecentTable } from "./OverviewRecentTable";

interface AdminOverviewViewProps {
  stats: AdminOverviewStats;
  settings: PublicSiteSettings;
  recentRegistrations: AdminRegistrationListItem[];
  isExporting: boolean;
  onExportExcel: () => void;
  onOpenSettings: () => void;
  onViewAll: (status?: "" | RegistrationStatusCode) => void;
  onSelectRegistration: (id: string) => void;
}

export function AdminOverviewView({
  stats,
  settings,
  recentRegistrations,
  isExporting,
  onExportExcel,
  onOpenSettings,
  onViewAll,
  onSelectRegistration,
}: AdminOverviewViewProps) {
  const kpiCards: Array<{
    label: string;
    caption: string;
    value: number;
    filter: "" | RegistrationStatusCode;
    icon: typeof Users;
  }> = [
    {
      label: "Total Pendaftar",
      caption: "Seluruh formulir masuk",
      value: stats.total,
      filter: "",
      icon: Users,
    },
    {
      label: "Menunggu Verifikasi",
      caption: "Antrean pemeriksaan",
      value: stats.menungguVerifikasi,
      filter: "MENUNGGU_VERIFIKASI",
      icon: Clock,
    },
    {
      label: "Perlu Revisi",
      caption: "Menunggu perbaikan berkas",
      value: stats.perluRevisi,
      filter: "PERLU_REVISI_BERKAS",
      icon: AlertTriangle,
    },
    {
      label: "Diterima",
      caption: "Lulus verifikasi panitia",
      value: stats.diterima,
      filter: "DITERIMA",
      icon: CheckCircle2,
    },
  ];

  const safeTotal = Math.max(1, stats.total);
  const distribution = [
    {
      label: "Diterima",
      count: stats.diterima,
      pct: Math.round((stats.diterima / safeTotal) * 100),
      bar: "bg-emerald-600",
    },
    {
      label: "Menunggu Verifikasi",
      count: stats.menungguVerifikasi,
      pct: Math.round((stats.menungguVerifikasi / safeTotal) * 100),
      bar: "bg-amber-500",
    },
    {
      label: "Perlu Revisi Berkas",
      count: stats.perluRevisi,
      pct: Math.round((stats.perluRevisi / safeTotal) * 100),
      bar: "bg-rose-500",
    },
  ];

  const verifiedRate =
    stats.total > 0 ? Math.round((stats.diterima / stats.total) * 100) : 0;

  const statGrid = (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {kpiCards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.label}
            type="button"
            onClick={() => onViewAll(card.filter)}
            className="flex min-w-0 cursor-pointer flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition-colors hover:border-[#003696]/30 hover:bg-[#FAFBFD]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#003696]/10 text-[#003696]">
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <p className="truncate text-xs font-medium text-slate-600 sm:text-sm">
                {card.label}
              </p>
            </div>
            <div className="mt-auto flex flex-col gap-1">
              <p
                className={`text-2xl leading-none font-semibold tracking-tight tabular-nums sm:text-3xl ${
                  card.value === 0 ? "text-slate-400" : "text-slate-900"
                }`}
              >
                {card.value}
              </p>
              <p className="truncate text-xs text-slate-500">{card.caption}</p>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      <AdminPageBanner
        title="Ringkasan SPMB"
        subtitle={`TA ${settings.academicYear} · ${settings.registrationWave} · Kuota ${settings.registrationQuota} siswa.`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSettings}
              className={`inline-flex h-9 cursor-pointer items-center rounded-lg px-3 text-xs font-semibold transition-colors ${
                settings.registrationOpen && !settings.quotaFull
                  ? "bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30"
                  : "bg-rose-500/25 text-rose-100 hover:bg-rose-500/35"
              }`}
            >
              {!settings.registrationOpen
                ? "Pendaftaran Ditutup"
                : settings.quotaFull
                  ? `Kuota Penuh (${stats.diterima}/${settings.registrationQuota})`
                  : "Pendaftaran Dibuka"}
            </button>
            <button
              type="button"
              onClick={onExportExcel}
              disabled={isExporting}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-semibold text-[#003696] transition-colors hover:bg-blue-50 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
              <span>{isExporting ? "Menyiapkan..." : "Export Excel"}</span>
            </button>
          </div>
        }
        stats={statGrid}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <OverviewRecentTable
          recentRegistrations={recentRegistrations}
          onViewAll={() => onViewAll("")}
          onSelectRegistration={onSelectRegistration}
        />

        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs xl:col-span-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Progres Verifikasi
            </h2>

            <div className="mt-4 space-y-4">
              {distribution.map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">
                      {row.label}
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {row.count} ({stats.total === 0 ? 0 : row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{
                        width: `${stats.total === 0 ? 0 : row.pct}%`,
                      }}
                      className={`h-full rounded-full transition-all duration-300 ${row.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">
                Rasio Diterima
              </span>
              <span className="text-sm font-bold text-[#003696] tabular-nums">
                {verifiedRate}%
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {stats.menungguVerifikasi > 0
                ? `${stats.menungguVerifikasi} pendaftar menunggu pemeriksaan berkas.`
                : "Seluruh antrean verifikasi telah diperiksa."}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
