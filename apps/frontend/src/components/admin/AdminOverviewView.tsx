"use client";

import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  RegistrationStatusCode,
} from "@spmb/shared";
import { OverviewRecentTable } from "./OverviewRecentTable";

interface AdminOverviewViewProps {
  stats: AdminOverviewStats;
  recentRegistrations: AdminRegistrationListItem[];
  onViewAll: (status?: "" | RegistrationStatusCode) => void;
  onSelectRegistration: (id: string) => void;
}

export function AdminOverviewView({
  stats,
  recentRegistrations,
  onViewAll,
  onSelectRegistration,
}: AdminOverviewViewProps) {
  const kpiCards: Array<{
    label: string;
    value: number;
    filter: "" | RegistrationStatusCode;
  }> = [
    { label: "Total Pendaftar", value: stats.total, filter: "" },
    {
      label: "Menunggu Verifikasi",
      value: stats.menungguVerifikasi,
      filter: "MENUNGGU_VERIFIKASI",
    },
    {
      label: "Perlu Revisi",
      value: stats.perluRevisi,
      filter: "PERLU_REVISI_BERKAS",
    },
    { label: "Diterima", value: stats.diterima, filter: "DITERIMA" },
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

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onViewAll(card.filter)}
            className="cursor-pointer rounded-xl border border-slate-200/80 bg-white p-4 text-left shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50/50 sm:p-5"
          >
            <p className="truncate text-xs font-medium text-slate-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
              {card.value}
            </p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <OverviewRecentTable
          recentRegistrations={recentRegistrations}
          onViewAll={() => onViewAll("")}
          onSelectRegistration={onSelectRegistration}
        />

        <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs xl:col-span-4">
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

          <div className="rounded-lg bg-[#F8FAFC] p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">
                Rasio Diterima
              </span>
              <span className="text-sm font-bold text-[#003696] tabular-nums">
                {verifiedRate}%
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              {stats.menungguVerifikasi > 0
                ? `${stats.menungguVerifikasi} pendaftar menunggu pemeriksaan berkas.`
                : "Seluruh antrean verifikasi telah diperiksa."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
