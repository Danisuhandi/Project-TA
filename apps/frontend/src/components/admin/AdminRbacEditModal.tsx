"use client";

import { useState } from "react";
import { Loader2, X } from "lucide-react";
import type { StaffAccountItem } from "@spmb/shared";

interface AdminRbacEditModalProps {
  account: StaffAccountItem;
  onClose: () => void;
  onUpdated: (user: StaffAccountItem) => void;
}

export function AdminRbacEditModal({
  account,
  onClose,
  onUpdated,
}: AdminRbacEditModalProps) {
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [password, setPassword] = useState("");
  const [isActive, setIsActive] = useState(account.isActive);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/admin/users/${account.id}`, {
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
      onClose();
    } catch {
      setErrorMsg("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs">
      <form
        onSubmit={handleSave}
        className="w-full max-w-md space-y-4 overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-[#003696] to-[#0B4EC2] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-semibold text-sky-200 uppercase">
              {account.role}
            </p>
            <h3 className="text-base font-extrabold">Edit Akun Staf</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-sky-100 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 pb-6">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200/80 bg-[#F4F7FC] px-3.5 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Email Login
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200/80 bg-[#F4F7FC] px-3.5 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Kata Sandi Baru{" "}
              <span className="font-normal text-slate-400">(opsional)</span>
            </label>
            <input
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="h-10 w-full rounded-xl border border-slate-200/80 bg-[#F4F7FC] px-3.5 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
            />
          </div>

          {account.role === "ADMIN" ? (
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFE] px-3.5 py-2.5 text-xs font-bold text-slate-700">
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
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {errorMsg}
            </p>
          ) : null}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 cursor-pointer rounded-xl bg-slate-100 px-4 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#002875] disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
