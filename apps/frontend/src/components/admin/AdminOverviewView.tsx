"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Users,
} from "lucide-react";
import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
} from "@spmb/shared";
import { STATUS_BADGE_STYLE, STATUS_LABEL_SHORT } from "./admin-utils";

interface AdminOverviewViewProps {
  stats: AdminOverviewStats;
  recentRegistrations: AdminRegistrationListItem[];
  onViewAll: () => void;
  onSelectRegistration: (id: string) => void;
}

export function AdminOverviewView({
  stats,
  recentRegistrations,
  onViewAll,
  onSelectRegistration,
}: AdminOverviewViewProps) {
  const kpiCards = [
    {
      label: "Total Pendaftar",
      value: stats.total,
      icon: Users,
      accent: "bg-[#003696]/10 text-[#003696]",
    },
    {
      label: "Menunggu Verifikasi",
      value: stats.menungguVerifikasi,
      icon: Clock,
      accent: "bg-amber-50 text-amber-700",
    },
    {
      label: "Perlu Revisi",
      value: stats.perluRevisi,
      icon: AlertTriangle,
      accent: "bg-rose-50 text-rose-700",
    },
    {
      label: "Diterima",
      value: stats.diterima,
      icon: CheckCircle2,
      accent: "bg-emerald-50 text-emerald-700",
    },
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
    <div className="space-y-6">
      {/* 4 KPI Cards — Full Width Balanced */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)] sm:p-5"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-500">
                  {card.label}
                </p>
                <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                  {card.value}
                </p>
              </div>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${card.accent}`}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Content Split — Zero Empty Space */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Kiri (8 kolom): Pendaftar Terbaru */}
        <div className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)] xl:col-span-8">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900 sm:text-base">
              Pendaftar Terbaru
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="group inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#003696] hover:text-[#002875]"
            >
              <span>Lihat Semua</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </button>
          </div>

          {recentRegistrations.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-xl bg-[#F5F7FB] py-12 text-center">
              <FileCheck2
                className="h-8 w-8 text-slate-300"
                strokeWidth={1.75}
              />
              <p className="mt-2 text-sm font-semibold text-slate-600">
                Belum ada pendaftar masuk
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    <th className="pb-2.5">Siswa</th>
                    <th className="pb-2.5">Jenis</th>
                    <th className="pb-2.5">Berkas</th>
                    <th className="pb-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentRegistrations.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => onSelectRegistration(item.id)}
                      className="cursor-pointer transition-colors hover:bg-[#F5F8FF]"
                    >
                      <td className="py-3 pr-3">
                        <p className="font-bold text-slate-900">
                          {item.namaLengkap}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {item.registrationNumber}
                        </p>
                      </td>
                      <td className="py-3 pr-3 text-xs text-slate-600">
                        {item.jenisPendaftaran}
                      </td>
                      <td className="py-3 pr-3 text-xs font-semibold text-slate-700 tabular-nums">
                        {item.verifiedDocsCount}/{item.uploadedDocsCount}
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
                        >
                          {STATUS_LABEL_SHORT[item.statusCode]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Kanan (4 kolom): Distribusi Status & Info Akses */}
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
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{
                        width: `${stats.total === 0 ? 0 : row.pct}%`,
                      }}
                      className={`h-full rounded-full transition-all duration-500 ${row.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F8FF] p-4">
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
          </div>
        </div>
      </div>
    </div>
  );
}
