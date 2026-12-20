"use client";

import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { ROLE_PERMISSIONS, type StaffAccountItem } from "@spmb/shared";
import { AdminRbacEditModal } from "./AdminRbacEditModal";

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
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {loading ? (
          <div className="col-span-2 rounded-2xl bg-white p-10 text-center text-sm text-slate-400 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)]">
            Memuat daftar akun...
          </div>
        ) : (
          users.map((account) => {
            const isSuper = account.role === "SUPERADMIN";
            return (
              <div
                key={account.id}
                className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${
                          isSuper
                            ? "bg-[#003696] text-white"
                            : "bg-[#F5F7FB] text-[#003696]"
                        }`}
                      >
                        {isSuper ? "Superadmin" : "Admin"}
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${
                          account.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {account.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <h3 className="mt-3 truncate text-base font-bold text-slate-900">
                      {account.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {account.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditing(account)}
                    className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F5F7FB] px-3 text-xs font-semibold text-[#003696] transition-colors hover:bg-[#003696] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Edit</span>
                  </button>
                </div>

                <p className="border-t border-slate-100 pt-3 text-xs text-slate-500">
                  {isSuper
                    ? "Akses penuh: verifikasi, hapus data, dan kelola akun."
                    : "Akses operasional: verifikasi berkas dan ekspor data."}
                </p>
              </div>
            );
          })
        )}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)]">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-bold text-slate-900">
            Matriks Hak Akses (RBAC)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#FAFBFD] text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-5 py-3">Fitur / Izin</th>
                <th className="px-4 py-3 text-center">Superadmin</th>
                <th className="px-4 py-3 text-center">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PERMISSION_ROWS.map((row) => (
                <tr key={row.key}>
                  <td className="px-5 py-3 font-medium text-slate-800">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {ROLE_PERMISSIONS.SUPERADMIN[row.key] ? (
                      <Check className="mx-auto h-4 w-4 text-emerald-600" />
                    ) : (
                      <X className="mx-auto h-4 w-4 text-slate-300" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {ROLE_PERMISSIONS.ADMIN[row.key] ? (
                      <Check className="mx-auto h-4 w-4 text-emerald-600" />
                    ) : (
                      <X className="mx-auto h-4 w-4 text-slate-300" />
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
