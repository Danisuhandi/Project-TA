"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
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
import { AdminPageBanner } from "./AdminPageBanner";
import { AdminSelect, type AdminSelectOption } from "./AdminSelect";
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

type JalurFilter = "" | "baru" | "pindahan";

const JALUR_OPTIONS: readonly AdminSelectOption<JalurFilter>[] = [
  { value: "", label: "Semua Jalur" },
  { value: "baru", label: "Siswa Baru" },
  { value: "pindahan", label: "Siswa Pindahan" },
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
  isExporting: boolean;
  onExportExcel: () => void;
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
  isExporting,
  onExportExcel,
  onSearchChange,
  onStatusChange,
  onPageChange,
  onSelectRegistration,
  onDeleteRegistration,
}: AdminRegistrationsViewProps) {
  const [jalurFilter, setJalurFilter] = useState<JalurFilter>("");
  const canDelete = role === "SUPERADMIN";

  const visibleItems = items.filter((item) => {
    if (!jalurFilter) return true;
    const normalized = item.jenisPendaftaran.toLowerCase();
    return jalurFilter === "pindahan"
      ? normalized.includes("pindah")
      : !normalized.includes("pindah");
  });

  return (
    <div className="flex flex-col gap-4">
      <AdminPageBanner
        title="Data Pendaftar"
        subtitle="Kelola berkas persyaratan, verifikasi kelulusan, dan cetak formulir siswa."
        actions={
          <button
            type="button"
            onClick={onExportExcel}
            disabled={isExporting}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-semibold text-[#003696] transition-colors hover:bg-blue-50 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span>{isExporting ? "Menyiapkan..." : "Export Excel"}</span>
          </button>
        }
      />

      {/* Toolbar Pencarian & Filter */}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={2}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari no. reg, nama, ortu, WA..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-[#F1F5F9] pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none sm:text-sm"
            />
          </div>

          <AdminSelect
            value={jalurFilter}
            options={JALUR_OPTIONS}
            onChange={setJalurFilter}
            ariaLabel="Filter jenis pendaftaran"
            className="sm:w-44"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <button
                key={filter.label}
                type="button"
                onClick={() => onStatusChange(filter.value)}
                className={`h-9 cursor-pointer rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#003696] text-white"
                    : "bg-[#F1F5F9] text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Tabel Data Pendaftar */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-slate-400">
            Memuat data pendaftar...
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <FileSearch className="h-9 w-9 text-slate-300" strokeWidth={1.75} />
            <p className="mt-2.5 text-sm font-medium text-slate-600">
              Tidak ada data pendaftar yang cocok
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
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
                      className="transition-colors hover:bg-slate-50"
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
                        <p className="font-semibold text-slate-900">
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
                          className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
                        >
                          {STATUS_LABEL_SHORT[item.statusCode]}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectRegistration(item.id)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#003696] hover:bg-[#003696] hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" strokeWidth={2} />
                            <span>Periksa</span>
                          </button>

                          {canDelete ? (
                            <button
                              type="button"
                              onClick={() => onDeleteRegistration(item)}
                              aria-label={`Hapus ${item.namaLengkap}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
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

        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 text-xs text-slate-500">
          <span>
            Total <strong className="text-slate-800">{totalCount}</strong>{" "}
            pendaftar
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
