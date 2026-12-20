"use client";

import { useState } from "react";
import { Check, Lock, Pencil, ShieldCheck, X } from "lucide-react";
import { ROLE_PERMISSIONS, type StaffAccountItem } from "@spmb/shared";
import { AdminRbacEditModal } from "./AdminRbacEditModal";
import { getInitials } from "./admin-utils";

interface AdminRbacViewProps {
  users: StaffAccountItem[];
  loading: boolean;
  onUpdated: (user: StaffAccountItem) => void;
}

const PERMISSION_ROWS: readonly {
  label: string;
  key: keyof (typeof ROLE_PERMISSIONS)["SUPERADMIN"];
}[] = [
  { label: "Lihat Data Pendaftar", key: "canViewRegistrations" },
  { label: "Verifikasi Berkas & Status", key: "canVerifyRegistrations" },
  { label: "Export Data ke Excel", key: "canExportRegistrations" },
  { label: "Hapus Data Pendaftar", key: "canDeleteRegistrations" },
  { label: "Kelola Akun & Hak Akses", key: "canManageUsers" },
];

export function AdminRbacView({
  users,
  loading,
  onUpdated,
}: AdminRbacViewProps) {
  const [editing, setEditing] = useState<StaffAccountItem | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {loading ? (
          <>
            <div className="h-44 animate-pulse rounded-2xl bg-white" />
            <div className="h-44 animate-pulse rounded-2xl bg-white" />
          </>
        ) : (
          users.map((account) => {
            const isSuper = account.role === "SUPERADMIN";
            return (
              <div
                key={account.id}
                className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200/75 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-18px_rgba(0,54,150,0.16)]"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    isSuper
                      ? "from-[#003696] to-sky-500"
                      : "from-sky-400 to-cyan-500"
                  }`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold shadow-xs ${
                        isSuper
                          ? "bg-gradient-to-br from-[#003696] to-[#0B4EC2] text-white"
                          : "bg-sky-50 text-[#003696] ring-1 ring-sky-200"
                      }`}
                    >
                      {getInitials(account.name)}
                      <span
                        className={`absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full ring-2 ring-white ${
                          account.isActive ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase ${
                            isSuper
                              ? "bg-[#003696] text-white"
                              : "bg-sky-100 text-[#003696]"
                          }`}
                        >
                          {isSuper ? "Superadmin" : "Admin"}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            account.isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {account.isActive ? "Aktif" : "Nonaktif"}
                        </span>
                      </div>
                      <h3 className="mt-1.5 truncate text-base font-extrabold text-slate-900">
                        {account.name}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {account.email}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditing(account)}
                    className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/80 bg-[#F4F7FC] px-3 text-xs font-bold text-[#003696] transition hover:border-[#003696] hover:bg-[#003696] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-[#F8FAFE] px-3.5 py-2.5 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#003696]" />
                  <span>
                    {isSuper
                      ? "Akses penuh: verifikasi, hapus data, & kelola akun."
                      : "Akses operasional: verifikasi berkas & ekspor data."}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_30px_-18px_rgba(0,54,150,0.14)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#003696]" strokeWidth={2.2} />
            <h2 className="text-sm font-extrabold text-slate-900">
              Matriks Hak Akses (RBAC)
            </h2>
          </div>
          <span className="rounded-full bg-[#F4F7FC] px-2.5 py-0.5 text-[11px] font-bold text-[#003696]">
            Maks. 2 Akun
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAFE] text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                <th className="px-5 py-3">Fitur / Izin</th>
                <th className="px-4 py-3 text-center">Superadmin</th>
                <th className="px-4 py-3 text-center">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PERMISSION_ROWS.map((row) => (
                <tr key={row.key} className="hover:bg-[#F4F7FC]/60">
                  <td className="px-5 py-3 font-semibold text-slate-800">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {ROLE_PERMISSIONS.SUPERADMIN[row.key] ? (
                      <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    ) : (
                      <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <X className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {ROLE_PERMISSIONS.ADMIN[row.key] ? (
                      <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    ) : (
                      <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <X className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing ? (
        <AdminRbacEditModal
          key={editing.id}
          account={editing}
          onClose={() => setEditing(null)}
          onUpdated={onUpdated}
        />
      ) : null}
    </div>
  );
}
