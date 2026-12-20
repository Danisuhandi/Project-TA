"use client";

import { useState } from "react";
import { Check, Loader2, Pencil, ShieldCheck, X } from "lucide-react";
import { ROLE_PERMISSIONS, type StaffAccountItem } from "@spmb/shared";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const openEdit = (user: StaffAccountItem) => {
    setEditing(user);
    setName(user.name);
    setEmail(user.email);
    setPassword("");
    setIsActive(user.isActive);
    setErrorMsg(null);
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/admin/users/${editing.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password: password.trim() || undefined,
          isActive,
        }),
      });
      const data = (await res.json()) as {
        user?: StaffAccountItem;
        error?: string;
      };
      if (!res.ok || !data.user) {
        setErrorMsg(data.error ?? "Gagal memperbarui akun.");
        return;
      }
      onUpdated(data.user);
      setEditing(null);
    } catch {
      setErrorMsg("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 2 Kartu Akun (1 Superadmin + 1 Admin) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {loading ? (
          <div className="col-span-2 rounded-2xl bg-white p-10 text-center text-sm text-slate-400">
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
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isSuper
                            ? "bg-[#003696] text-white"
                            : "bg-sky-50 text-[#003696]"
                        }`}
                      >
                        {isSuper ? "SUPERADMIN" : "ADMIN"}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          account.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {account.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <h3 className="mt-3 truncate text-base font-extrabold text-slate-900">
                      {account.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {account.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEdit(account)}
                    className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#F5F7FB] px-3 text-xs font-bold text-[#003696] transition hover:bg-[#003696] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-[#003696]" />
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

      {/* Matriks RBAC */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_-14px_rgba(0,54,150,0.14)]">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-bold text-slate-900">
            Matriks Hak Akses (RBAC)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAFD] text-[11px] font-bold tracking-wider text-slate-500 uppercase">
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

      {/* Modal Edit Akun */}
      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                Edit Akun ({editing.role})
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Nama
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 w-full rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#003696]/25 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 w-full rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#003696]/25 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Kata Sandi Baru (kosongkan jika tidak diganti)
              </label>
              <input
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="h-10 w-full rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#003696]/25 focus:outline-none"
              />
            </div>

            {editing.role === "ADMIN" ? (
              <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F5F7FB] px-3.5 py-2.5 text-xs font-semibold text-slate-700">
                <span>Status Akun Aktif (boleh login)</span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-[#003696]"
                />
              </label>
            ) : null}

            {errorMsg ? (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {errorMsg}
              </p>
            ) : null}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-9 cursor-pointer rounded-xl bg-slate-100 px-4 text-xs font-semibold text-slate-700"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-4 text-xs font-bold text-white hover:bg-[#002875] disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                <span>Simpan</span>
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
