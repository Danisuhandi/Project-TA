"use client";

import { ArrowRight, FileCheck2 } from "lucide-react";
import type { AdminRegistrationListItem } from "@spmb/shared";
import { STATUS_BADGE_STYLE, STATUS_LABEL_SHORT } from "../utils/admin-utils";

interface OverviewRecentTableProps {
  recentRegistrations: AdminRegistrationListItem[];
  onViewAll: () => void;
  onSelectRegistration: (id: string) => void;
}

export function OverviewRecentTable({
  recentRegistrations,
  onViewAll,
  onSelectRegistration,
}: OverviewRecentTableProps) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs xl:col-span-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Pendaftar Terbaru
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#003696] hover:text-[#002875]"
        >
          <span>Lihat Semua</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>

      {recentRegistrations.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-xl bg-[#F8FAFC] py-14 text-center">
          <FileCheck2 className="h-8 w-8 text-slate-300" strokeWidth={1.75} />
          <p className="mt-2.5 text-sm font-medium text-slate-600">
            Belum ada pendaftar masuk
          </p>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="pb-2.5">Siswa</th>
                <th className="pb-2.5">Jenis</th>
                <th className="pb-2.5">Berkas</th>
                <th className="pb-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentRegistrations.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onSelectRegistration(item.id)}
                  className="cursor-pointer transition-colors hover:bg-slate-50"
                >
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-900">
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
                  <td className="py-3 text-right">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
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
    </section>
  );
}
