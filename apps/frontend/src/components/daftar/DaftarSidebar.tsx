"use client";

import Link from "next/link";
import { FileCheck2, MapPin, Phone } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { useSiteSettings } from "@/lib/use-site-settings";

interface DaftarSidebarProps {
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function DaftarSidebar({ onSwitchTab }: DaftarSidebarProps) {
  const { settings } = useSiteSettings();
  const waDigits = settings.whatsappNumber.replace(/\D/g, "") || "628127249733";
  const displayWa = waDigits.startsWith("62")
    ? `0${waDigits.slice(2)}`
    : waDigits;

  return (
    <aside className="lg:sticky lg:top-24 lg:col-span-4">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <h3 className="text-sm font-bold text-slate-900">
          Kontak Panitia SPMB
        </h3>

        <ul className="mt-4 space-y-3 text-xs text-slate-600">
          <li className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#003696]"
              strokeWidth={1.75}
            />
            <span className="leading-relaxed">
              Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Panjang, Bandar
              Lampung
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-[#003696]"
              strokeWidth={1.75}
            />
            <span className="tabular-nums">(0721) 31944</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-emerald-600"
              strokeWidth={1.75}
            />
            <span className="font-semibold text-slate-800 tabular-nums">
              {displayWa} (Panitia SPMB)
            </span>
          </li>
        </ul>

        <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
          <a
            href={`https://wa.me/${waDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Chat WhatsApp Panitia</span>
          </a>

          {onSwitchTab ? (
            <button
              type="button"
              onClick={() => onSwitchTab("alur-syarat")}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F5F7FB] px-4 text-xs font-semibold text-[#003696] transition hover:bg-[#EEF4FF]"
            >
              <FileCheck2 className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Lihat Alur &amp; Syarat</span>
            </button>
          ) : (
            <Link
              href="/spmb?tab=alur-syarat"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#F5F7FB] px-4 text-xs font-semibold text-[#003696] transition hover:bg-[#EEF4FF]"
            >
              <FileCheck2 className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Lihat Alur &amp; Syarat</span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
