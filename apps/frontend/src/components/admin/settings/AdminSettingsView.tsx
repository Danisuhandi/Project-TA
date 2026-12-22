"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type {
  AdminAuditLogItem,
  PublicSiteSettings,
  StaffAccountItem,
} from "@spmb/shared";
import { AdminPageBanner } from "../layout/AdminPageBanner";
import { AdminAccountSection } from "./AdminAccountSection";
import { AdminAuditLogCard } from "./AdminAuditLogCard";
import { SiteServiceTogglesCard } from "./SiteServiceTogglesCard";

interface AdminSettingsViewProps {
  settings: PublicSiteSettings;
  account: StaffAccountItem | null;
  fallbackUser: { name: string; email: string };
  auditLogs: AdminAuditLogItem[];
  loading: boolean;
  onSettingsSaved: (next: PublicSiteSettings) => void;
  onAccountSaved: (updated: StaffAccountItem, passwordChanged: boolean) => void;
}

export function AdminSettingsView({
  settings,
  account,
  fallbackUser,
  auditLogs,
  loading,
  onSettingsSaved,
  onAccountSaved,
}: AdminSettingsViewProps) {
  const [draft, setDraft] = useState<PublicSiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationOpen: draft.registrationOpen,
          statusCheckOpen: draft.statusCheckOpen,
          chatbotEnabled: draft.chatbotEnabled,
          academicYear: draft.academicYear.trim(),
          registrationWave: draft.registrationWave.trim(),
          registrationQuota: Number(draft.registrationQuota) || 60,
          registrationClosedMessage: draft.registrationClosedMessage.trim(),
          announcementBannerEnabled: draft.announcementBannerEnabled,
          announcementBannerText: draft.announcementBannerText.trim(),
          whatsappNumber: draft.whatsappNumber.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        settings?: PublicSiteSettings;
        error?: string;
      };
      if (!res.ok || !data.settings) {
        setError(data.error ?? "Gagal menyimpan pengaturan.");
        return;
      }
      setDraft(data.settings);
      onSettingsSaved(data.settings);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <AdminPageBanner
        title="Pengaturan SPMB"
        subtitle="Atur status aktif layanan publik, periode pendaftaran, akun admin, dan pantau riwayat aktivitas."
      />

      <form
        onSubmit={(e) => void handleSaveSettings(e)}
        className="grid grid-cols-1 gap-4 xl:grid-cols-12"
      >
        <SiteServiceTogglesCard draft={draft} onChange={setDraft} />

        {/* Kanan: Periode, Kuota, WhatsApp & Pesan Penutupan */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs xl:col-span-7">
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Periode &amp; Informasi Pendaftaran
              </h2>
              <p className="text-xs text-slate-500">
                Otomatis ditampilkan pada halaman publik SPMB dan nomor
                registrasi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="set-year"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Tahun Ajaran
                </label>
                <input
                  id="set-year"
                  type="text"
                  required
                  value={draft.academicYear}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      academicYear: e.target.value,
                    }))
                  }
                  placeholder="2027/2028"
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-wave"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Gelombang Aktif
                </label>
                <input
                  id="set-wave"
                  type="text"
                  required
                  value={draft.registrationWave}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      registrationWave: e.target.value,
                    }))
                  }
                  placeholder="Gelombang I"
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-quota"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Kuota Siswa
                </label>
                <input
                  id="set-quota"
                  type="number"
                  min={1}
                  max={1000}
                  required
                  value={draft.registrationQuota}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      registrationQuota: Number(e.target.value) || 1,
                    }))
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 tabular-nums focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="set-wa"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Nomor WhatsApp Panitia SPMB
              </label>
              <input
                id="set-wa"
                type="tel"
                required
                value={draft.whatsappNumber}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    whatsappNumber: e.target.value,
                  }))
                }
                placeholder="628127249733"
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 font-mono text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="set-closed-msg"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Pesan Saat Pendaftaran Ditutup
              </label>
              <textarea
                id="set-closed-msg"
                rows={3}
                required
                value={draft.registrationClosedMessage}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    registrationClosedMessage: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-slate-900 focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
              />
            </div>

            {error ? (
              <div className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            ) : null}
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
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
              <span>{saving ? "Menyimpan..." : "Simpan Pengaturan"}</span>
            </button>
          </div>
        </section>
      </form>

      <AdminAccountSection
        key={account?.updatedAt ?? "fallback"}
        account={account}
        fallbackUser={fallbackUser}
        onSaved={onAccountSaved}
      />

      <AdminAuditLogCard logs={auditLogs} loading={loading} />
    </div>
  );
}
