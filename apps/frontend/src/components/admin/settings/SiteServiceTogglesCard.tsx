"use client";

import { SlidersHorizontal } from "lucide-react";
import type { PublicSiteSettings } from "@spmb/shared";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";

interface SiteServiceTogglesCardProps {
  draft: PublicSiteSettings;
  onChange: React.Dispatch<React.SetStateAction<PublicSiteSettings>>;
}

export function SiteServiceTogglesCard({
  draft,
  onChange,
}: SiteServiceTogglesCardProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs xl:col-span-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#003696]/10 text-[#003696]">
          <SlidersHorizontal className="h-4.5 w-4.5" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Kontrol Layanan Publik
          </h2>
          <p className="text-xs text-slate-500">
            Aktif atau nonaktifkan fitur portal SPMB kapan saja.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
          <ToggleSwitch
            checked={draft.registrationOpen}
            onChange={(val) =>
              onChange((prev) => ({ ...prev, registrationOpen: val }))
            }
            plain
            label="Formulir Pendaftaran SPMB"
            description={
              draft.registrationOpen
                ? "Wali murid dapat mengisi & mengirim pendaftaran baru."
                : "Formulir ditutup; pengiriman baru ditolak oleh server."
            }
          />
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
          <ToggleSwitch
            checked={draft.statusCheckOpen}
            onChange={(val) =>
              onChange((prev) => ({ ...prev, statusCheckOpen: val }))
            }
            plain
            label="Layanan Cek Status SPMB"
            description="Izinkan wali murid melacak status verifikasi berkas."
          />
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
          <ToggleSwitch
            checked={draft.chatbotEnabled}
            onChange={(val) =>
              onChange((prev) => ({ ...prev, chatbotEnabled: val }))
            }
            plain
            label="Asisten AI Chatbot SPMB"
            description="Tampilkan asisten AI tanya jawab di halaman publik."
          />
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
          <ToggleSwitch
            checked={draft.announcementBannerEnabled}
            onChange={(val) =>
              onChange((prev) => ({
                ...prev,
                announcementBannerEnabled: val,
              }))
            }
            plain
            label="Banner Pengumuman Cepat"
            description="Tampilkan pita info singkat di bagian atas website."
          />
          {draft.announcementBannerEnabled ? (
            <input
              type="text"
              maxLength={220}
              value={draft.announcementBannerText}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  announcementBannerText: e.target.value,
                }))
              }
              placeholder="Contoh: Pendaftaran Gelombang I dibuka hingga 31 Maret 2027."
              className="mt-3 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#003696] focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
