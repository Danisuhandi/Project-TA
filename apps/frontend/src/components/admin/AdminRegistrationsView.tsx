"use client";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileSearch,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffRole,
} from "@spmb/shared";
import {
  getInitials,
  STATUS_BADGE_STYLE,
  STATUS_DOT_STYLE,
  STATUS_LABEL_SHORT,
} from "./admin-utils";
import { RegistrationMobileList } from "./RegistrationMobileList";

interface AdminRegistrationsViewProps {
  items: AdminRegistrationListItem[];
  stats: AdminOverviewStats;
  loading: boolean;
  search: string;
  statusFilter: "" | RegistrationStatusCode;
  page: number;
  totalPages: number;
  totalCount: number;
  role: StaffRole;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: "" | RegistrationStatusCode) => void;
  onPageChange: (nextPage: number) => void;
  onSelectRegistration: (id: string) => void;
  onDeleteRegistration: (item: AdminRegistrationListItem) => void;
}

export function AdminRegistrationsView({
  items,
  stats,
  loading,
  search,
  statusFilter,
  page,
  totalPages,
  totalCount,
  role,
  onSearchChange,
  onStatusChange,
  onPageChange,
  onSelectRegistration,
  onDeleteRegistration,
}: AdminRegistrationsViewProps) {
  const canDelete = role === "SUPERADMIN";

  const statusFilters: readonly {
    value: "" | RegistrationStatusCode;
    label: string;
    count: number;
  }[] = [
    { value: "", label: "Semua", count: stats.total },
    {
      value: "MENUNGGU_VERIFIKASI",
      label: "Menunggu",
      count: stats.menungguVerifikasi,
    },
    { value: "PERLU_REVISI_BERKAS", label: "Revisi", count: stats.perluRevisi },
    { value: "DITERIMA", label: "Diterima", count: stats.diterima },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar Pencarian & Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/75 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_-18px_rgba(0,54,150,0.14)] lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari no. reg, siswa, ortu, atau WA..."
            className="h-10 w-full rounded-xl border border-slate-200/80 bg-[#F4F7FC] pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F7FC] p-1">
          {statusFilters.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <button
                key={filter.label}
                type="button"
                onClick={() => onStatusChange(filter.value)}
                className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition ${
                  active
                    ? "bg-[#003696] text-white shadow-xs"
                    : "text-slate-600 hover:bg-white hover:text-[#003696]"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] tabular-nums ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabel Desktop & Kartu Mobile */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-18px_rgba(0,54,150,0.14)]">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-14 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F7FC] text-slate-400">
              <FileSearch className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <p className="mt-3 text-sm font-bold text-slate-700">
              Tidak ada data pendaftar
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Coba ubah filter status atau kata kunci pencarian.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-[#F8FAFE] text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    <th className="px-5 py-3.5">Calon Siswa</th>
                    <th className="px-4 py-3.5">No. Registrasi</th>
                    <th className="px-4 py-3.5">Orang Tua / WA</th>
                    <th className="px-4 py-3.5">Berkas</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => {
                    const ratio = Math.min(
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
                        className="group transition-colors hover:bg-[#F4F7FC]/80"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003696]/10 text-xs font-extrabold text-[#003696]">
                              {getInitials(item.namaLengkap)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-bold text-slate-900">
                                {item.namaLengkap}
                              </p>
                              <p className="truncate text-xs text-slate-500">
                                {item.jenisPendaftaran} • {item.sekolahAsal}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-mono text-xs font-bold text-[#003696]">
                            {item.registrationNumber}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {item.registrationDate}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="text-xs font-semibold text-slate-800">
                            {item.parentName}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                            {item.noHpWhatsapp}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100">
                              <div
                                style={{ width: `${ratio}%` }}
                                className={`h-full rounded-full ${
                                  ratio === 100
                                    ? "bg-emerald-500"
                                    : "bg-[#003696]"
                                }`}
                              />
                            </div>
                            <span className="text-xs font-bold text-slate-700 tabular-nums">
                              {item.verifiedDocsCount}/{item.uploadedDocsCount}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLE[item.statusCode]}`}
                            />
                            <span>{STATUS_LABEL_SHORT[item.statusCode]}</span>
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectRegistration(item.id)}
                              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#003696]/10 px-3 text-xs font-bold text-[#003696] transition hover:bg-[#003696] hover:text-white"
                            >
                              <Eye className="h-3.5 w-3.5" strokeWidth={2.1} />
                              <span>Periksa</span>
                            </button>

                            {canDelete ? (
                              <button
                                type="button"
                                onClick={() => onDeleteRegistration(item)}
                                aria-label={`Hapus ${item.namaLengkap}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <RegistrationMobileList
              items={items}
              canDelete={canDelete}
              onSelect={onSelectRegistration}
              onDelete={onDeleteRegistration}
            />
          </>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-[#F8FAFE]/70 px-4 py-3 text-xs text-slate-500 sm:px-5">
          <span>
            Menampilkan <strong className="text-slate-800">{items.length}</strong>{" "}
            dari <strong className="text-slate-800">{totalCount}</strong>{" "}
            pendaftar
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-700 transition hover:border-[#003696]/40 hover:text-[#003696] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-bold text-slate-700 tabular-nums">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-700 transition hover:border-[#003696]/40 hover:text-[#003696] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
