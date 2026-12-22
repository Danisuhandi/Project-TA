"use client";

import { useState } from "react";
import { Check, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import type { StaffAccountItem } from "@spmb/shared";

interface AdminAccountSectionProps {
  account: StaffAccountItem | null;
  fallbackUser: { name: string; email: string };
  onSaved: (updated: StaffAccountItem, passwordChanged: boolean) => void;
}

export function AdminAccountSection({
  account,
  fallbackUser,
  onSaved,
}: AdminAccountSectionProps) {
  const [name, setName] = useState(account?.name ?? fallbackUser.name);
  const [email, setEmail] = useState(account?.email ?? fallbackUser.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          currentPassword: currentPassword.trim() || undefined,
          newPassword: newPassword.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        account?: StaffAccountItem;
        error?: string;
      };
      if (!res.ok || !data.account) {
        setError(data.error ?? "Gagal memperbarui profil akun.");
        return;
      }
      const changedPwd = newPassword.trim().length > 0;
      setCurrentPassword("");
      setNewPassword("");
      onSaved(data.account, changedPwd);
    } catch {
      setError("Koneksi ke server gagal.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#003696]/10 text-[#003696]">
          <KeyRound className="h-4.5 w-4.5" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Akun &amp; Keamanan Admin
          </h2>
          <p className="text-xs text-slate-500">
            Ubah nama tampilan, email, atau ganti kata sandi secara berkala.
          </p>
        </div>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="admin-name"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Nama Admin
            </label>
            <input
              id="admin-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email Login
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="admin-current-pwd"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Kata Sandi Saat Ini
            </label>
            <div className="relative">
              <input
                id="admin-current-pwd"
                type={showCurrent ? "text" : "password"}
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Wajib jika ganti kata sandi"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-10 pl-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((p) => !p)}
                aria-label="Tampilkan kata sandi saat ini"
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 hover:text-slate-700"
              >
                {showCurrent ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-new-pwd"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Kata Sandi Baru (Opsional)
            </label>
            <div className="relative">
              <input
                id="admin-new-pwd"
                type={showNew ? "text" : "password"}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 10 karakter (A-Z, a-z, 0-9)"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-10 pl-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowNew((p) => !p)}
                aria-label="Tampilkan kata sandi baru"
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 hover:text-slate-700"
              >
                {showNew ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {error ? (
          <div className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        ) : null}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#003696] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#002875] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
            )}
            <span>{saving ? "Menyimpan..." : "Simpan Akun"}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
