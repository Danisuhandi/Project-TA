"use client";

import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { ROLE_PERMISSIONS, type StaffAccountItem } from "@spmb/shared";
import { AdminPageBanner } from "./AdminPageBanner";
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
  { label: "Kelola Dokumen Akademik", key: "canManageAcademicDocs" },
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
    <div className="flex flex-col gap-4">
      <AdminPageBanner
        title="Kelola Akses"
        subtitle="Pengaturan akun Superadmin, Admin operasional, dan matriks izin RBAC."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {loading ? (
          <div className="col-span-2 rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-400 shadow-xs">
            Memuat daftar akun...
          </div>
        ) : (
          users.map((account) => {
            const isSuper = account.role === "SUPERADMIN";
            return (
              <section
                key={account.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        isSuper
                          ? "bg-[#003696] text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {isSuper ? "Superadmin" : "Admin"}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        account.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {account.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>
                  <h2 className="mt-3 truncate text-base font-semibold text-slate-900">
                    {account.name}
                  </h2>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {account.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setEditing(account)}
                  className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#003696] hover:bg-[#003696] hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Edit</span>
                </button>
              </section>
            );
          })
        )}
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="border-b border-slate-200/80 px-5 py-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Matriks Hak Akses (RBAC)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3.5">Fitur / Izin</th>
                <th className="px-4 py-3.5 text-center">Superadmin</th>
                <th className="px-4 py-3.5 text-center">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PERMISSION_ROWS.map((row) => (
                <tr key={row.key}>
                  <td className="px-5 py-3.5 font-medium text-slate-800">
                    {row.label}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    {ROLE_PERMISSIONS.SUPERADMIN[row.key] ? (
                      <Check className="mx-auto h-4 w-4 text-emerald-600" />
                    ) : (
                      <X className="mx-auto h-4 w-4 text-slate-300" />
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-center">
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
      </section>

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
