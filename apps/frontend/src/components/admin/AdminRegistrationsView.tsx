"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileSearch,
  Search,
  Trash2,
} from "lucide-react";
import type {
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffRole,
} from "@spmb/shared";
import { STATUS_BADGE_STYLE, STATUS_LABEL_SHORT } from "./admin-utils";
import { RegistrationMobileList } from "./RegistrationMobileList";

const STATUS_FILTERS: readonly {
  value: "" | RegistrationStatusCode;
  label: string;
}[] = [
  { value: "", label: "Semua" },
  { value: "MENUNGGU_VERIFIKASI", label: "Menunggu" },
  { value: "PERLU_REVISI_BERKAS", label: "Revisi" },
  { value: "DITERIMA", label: "Diterima" },
];

interface AdminRegistrationsViewProps {
  items: AdminRegistrationListItem[];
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
  const [jalurFilter, setJalurFilter] = useState<"" | "baru" | "pindahan">("");
  const canDelete = role === "SUPERADMIN";

  const visibleItems = items.filter((item) => {
    if (!jalurFilter) return true;
    const normalized = item.jenisPendaftaran.toLowerCase();
    return jalurFilter === "pindahan"
      ? normalized.includes("pindah")
      : !normalized.includes("pindah");
  });

  return (
    <div className="space-y-4">
      {/* Floating Toolbar Pencarian & Filter */}
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={2}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari no. reg, nama, ortu, WA..."
              className="h-10 w-full rounded-xl bg-[#F5F7FB] pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter jenis pendaftaran"
            value={jalurFilter}
            onChange={(e) =>
              setJalurFilter(e.target.value as "" | "baru" | "pindahan")
            }
            className="h-10 rounded-xl bg-[#F5F7FB] px-3 text-xs font-semibold text-slate-700 focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none sm:w-40"
          >
            <option value="">Semua Jalur</option>
            <option value="baru">Siswa Baru</option>
            <option value="pindahan">Siswa Pindahan</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <button
                key={filter.label}
                type="button"
                onClick={() => onStatusChange(filter.value)}
                className={`h-9 cursor-pointer rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#003696] text-white"
                    : "bg-[#F5F7FB] text-slate-600 hover:bg-[#EDF2FA] hover:text-[#003696]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Table Card */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)]">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-slate-400">
            Memuat data pendaftar...
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
            <FileSearch className="h-9 w-9 text-slate-300" strokeWidth={1.75} />
            <p className="mt-2.5 text-sm font-semibold text-slate-600">
              Tidak ada data pendaftar yang cocok
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-[#FAFBFD] text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    <th className="px-5 py-3.5">No. Registrasi</th>
                    <th className="px-4 py-3.5">Calon Siswa</th>
                    <th className="px-4 py-3.5">Orang Tua / WA</th>
                    <th className="px-4 py-3.5">Berkas</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleItems.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#F5F7FB]"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-xs font-bold text-[#003696]">
                          {item.registrationNumber}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {item.registrationDate}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-slate-900">
                          {item.namaLengkap}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.jenisPendaftaran} • {item.sekolahAsal}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-xs font-medium text-slate-800">
                          {item.parentName}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                          {item.noHpWhatsapp}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-slate-700 tabular-nums">
                        {item.verifiedDocsCount}/{item.uploadedDocsCount} valid
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
                        >
                          {STATUS_LABEL_SHORT[item.statusCode]}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectRegistration(item.id)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F5F7FB] px-3 text-xs font-semibold text-[#003696] transition-colors hover:bg-[#003696] hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" strokeWidth={2} />
                            <span>Periksa</span>
                          </button>

                          {canDelete ? (
                            <button
                              type="button"
                              onClick={() => onDeleteRegistration(item)}
                              aria-label={`Hapus ${item.namaLengkap}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <RegistrationMobileList
              items={visibleItems}
              canDelete={canDelete}
              onSelect={onSelectRegistration}
              onDelete={onDeleteRegistration}
            />
          </>
        )}

        {/* Footer Pagination */}
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:px-5">
          <span>
            Total <strong className="text-slate-800">{totalCount}</strong>{" "}
            pendaftar
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-[#F5F7FB] text-slate-700 transition-colors hover:bg-slate-200/70 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-semibold text-slate-700 tabular-nums">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-[#F5F7FB] text-slate-700 transition-colors hover:bg-slate-200/70 disabled:cursor-not-allowed disabled:opacity-40"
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
