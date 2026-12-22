"use client";

import { History } from "lucide-react";
import type { AdminAuditLogItem } from "@spmb/shared";

interface AdminAuditLogCardProps {
  logs: AdminAuditLogItem[];
  loading: boolean;
}

const ACTION_LABELS: Record<string, { label: string; style: string }> = {
  VERIFY_REGISTRATION: {
    label: "Verifikasi",
    style: "bg-blue-50 text-[#003696]",
  },
  DELETE_REGISTRATION: {
    label: "Hapus Pendaftar",
    style: "bg-rose-50 text-rose-700",
  },
  CREATE_DOCUMENT: {
    label: "Tambah Dokumen",
    style: "bg-emerald-50 text-emerald-700",
  },
  UPDATE_DOCUMENT: {
    label: "Edit Dokumen",
    style: "bg-amber-50 text-amber-700",
  },
  DELETE_DOCUMENT: {
    label: "Hapus Dokumen",
    style: "bg-rose-50 text-rose-700",
  },
  UPDATE_SETTINGS: {
    label: "Pengaturan",
    style: "bg-blue-50 text-[#003696]",
  },
  CHANGE_PASSWORD: {
    label: "Ganti Sandi",
    style: "bg-amber-50 text-amber-700",
  },
  UPDATE_ACCOUNT: {
    label: "Profil Admin",
    style: "bg-slate-100 text-slate-700",
  },
};

function formatShortTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminAuditLogCard({ logs, loading }: AdminAuditLogCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#003696]/10 text-[#003696]">
          <History className="h-4.5 w-4.5" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Riwayat Aktivitas Admin
          </h2>
          <p className="text-xs text-slate-500">
            Catatan 25 perubahan terakhir pada pendaftar, dokumen, dan pengaturan.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-10 text-center text-xs text-slate-400">
          Memuat riwayat aktivitas...
        </div>
      ) : logs.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400">
          Belum ada aktivitas yang tercatat.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {logs.map((item) => {
            const meta = ACTION_LABELS[item.action] ?? {
              label: item.action,
              style: "bg-slate-100 text-slate-700",
            };
            return (
              <li
                key={item.id}
                className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.style}`}
                  >
                    {meta.label}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800">
                      {item.target}
                    </p>
                    {item.detail ? (
                      <p className="truncate text-[11px] text-slate-500">
                        {item.detail}
                      </p>
                    ) : null}
                  </div>
                </div>
                <span className="shrink-0 text-[11px] text-slate-400 tabular-nums">
                  {formatShortTime(item.createdAt)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
