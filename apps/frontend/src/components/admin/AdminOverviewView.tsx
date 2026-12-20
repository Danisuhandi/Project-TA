"use client";

import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffRole,
} from "@spmb/shared";
import { OverviewRecentTable } from "./OverviewRecentTable";

interface AdminOverviewViewProps {
  role: StaffRole;
  stats: AdminOverviewStats;
  recentRegistrations: AdminRegistrationListItem[];
  onViewAll: (status?: "" | RegistrationStatusCode) => void;
  onSelectRegistration: (id: string) => void;
  onOpenRbac: () => void;
}

export function AdminOverviewView({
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
      bar: "bg-emerald-500",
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

  return (
    <div className="space-y-4">
      {/* 4 Floating KPI Cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onViewAll(card.filter)}
            className="cursor-pointer rounded-2xl bg-white p-5 text-left shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)] transition-colors hover:bg-[#FAFBFD]"
          >
            <p className="truncate text-xs font-medium text-slate-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
              {card.value}
            </p>
          </button>
        ))}
      </div>

      {/* Balanced 12-Col Floating Content */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <OverviewRecentTable
          recentRegistrations={recentRegistrations}
          onViewAll={() => onViewAll("")}
          onSelectRegistration={onSelectRegistration}
        />

        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-white p-5 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)] xl:col-span-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base">
              Progres Verifikasi
            </h2>

            <div className="mt-5 space-y-4">
              {distribution.map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">
                      {row.label}
                    </span>
                    <span className="font-bold text-slate-900 tabular-nums">
                      {row.count} ({stats.total === 0 ? 0 : row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F7FB]">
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

          <button
            type="button"
            disabled={role !== "SUPERADMIN"}
            onClick={role === "SUPERADMIN" ? onOpenRbac : undefined}
            className={`w-full rounded-xl bg-[#F5F7FB] p-4 text-left ${
              role === "SUPERADMIN"
                ? "cursor-pointer transition-colors hover:bg-[#EDF2FA]"
                : "cursor-default"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Akun Internal Aktif
              </span>
              <span className="text-sm font-extrabold text-[#003696] tabular-nums">
                {stats.activeStaff} / {stats.totalStaff}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              RBAC: 1 Superadmin &amp; 1 Admin SPMB
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
