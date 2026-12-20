"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FilePlus2 } from "lucide-react";
import type { AdminRegistrationListItem } from "@spmb/shared";
import {
  getInitials,
  STATUS_BADGE_STYLE,
  STATUS_DOT_STYLE,
  STATUS_LABEL_SHORT,
} from "./admin-utils";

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
    <div className="flex flex-col rounded-2xl border border-slate-200/75 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-18px_rgba(0,54,150,0.14)] xl:col-span-8">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
            Pendaftar Terbaru
          </h3>
          <span className="rounded-full bg-[#F4F7FC] px-2.5 py-0.5 text-[11px] font-bold text-[#003696] tabular-nums">
            {recentRegistrations.length} terbaru
          </span>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="group inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#003696] transition hover:bg-[#003696]/8"
        >
          <span>Lihat Semua</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.2}
          />
        </button>
      </div>

      {recentRegistrations.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFE] px-6 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003696]/10 text-[#003696]">
            <FilePlus2 className="h-6 w-6" strokeWidth={1.9} />
          </span>
          <p className="mt-3 text-sm font-bold text-slate-800">
            Belum ada pendaftar masuk
          </p>
          <p className="mt-1 max-w-xs text-xs text-slate-500">
            Data siswa baru yang mengisi formulir SPMB akan langsung muncul di
            sini.
          </p>
          <Link
            href="/daftar"
            target="_blank"
            className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#003696] px-4 text-xs font-bold text-white shadow-xs transition hover:bg-[#002875]"
          >
            <span>Buka Formulir Pendaftaran</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                <th className="pb-3">Calon Siswa</th>
                <th className="pb-3">Jalur</th>
                <th className="pb-3">Berkas</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentRegistrations.map((item) => {
                const docRatio = Math.min(
                  100,
                  Math.round(
                    (item.verifiedDocsCount /
                      Math.max(1, item.uploadedDocsCount)) *
                      100
                  )
                );
                return (
                  <tr
                    key={item.id}
                    onClick={() => onSelectRegistration(item.id)}
                    className="group cursor-pointer transition-colors hover:bg-[#F4F7FC]"
                  >
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003696]/10 text-xs font-extrabold text-[#003696]">
                          {getInitials(item.namaLengkap)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-slate-900 group-hover:text-[#003696]">
                            {item.namaLengkap}
                          </p>
                          <p className="font-mono text-[11px] text-slate-500">
                            {item.registrationNumber}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                        {item.jenisPendaftaran}
                      </span>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100">
                          <div
                            style={{ width: `${docRatio}%` }}
                            className={`h-full rounded-full ${
                              docRatio === 100
                                ? "bg-emerald-500"
                                : "bg-[#003696]"
                            }`}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 tabular-nums">
                          {item.verifiedDocsCount}/{item.uploadedDocsCount}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLE[item.statusCode]}`}
                        />
                        <span>{STATUS_LABEL_SHORT[item.statusCode]}</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
