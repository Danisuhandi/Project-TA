import Link from "next/link";
import { FileCheck2, MapPin, Phone } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SchoolLetterhead } from "@/components/shared/SchoolLetterhead";

interface DaftarSidebarProps {
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function DaftarSidebar({ onSwitchTab }: DaftarSidebarProps) {
  return (
    <aside className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
      <ScrollReveal variant="fade-left" delay={100} duration={550}>
        <div className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
          <SchoolLetterhead
            subtitle="“Let's Open Your Mind With Us”"
            italicSubtitle
          />

          <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
            <p className="text-[11px] font-bold tracking-wider text-[#1A235C] uppercase">
              Diisi Bag. Pendaftaran
            </p>
            <dl className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-500">No. Registrasi</dt>
                <dd className="text-right font-semibold text-slate-800">
                  Otomatis setelah kirim
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-500">Tgl. Pendaftaran</dt>
                <dd className="text-right font-semibold text-slate-800">
                  Hari ini
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-500">No. Induk Siswa</dt>
                <dd className="text-right font-semibold text-slate-800">
                  Ditetapkan saat verifikasi
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="fade-left" delay={160} duration={550}>
        <div className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
          <h3 className="text-sm font-extrabold text-slate-900">
            Bantuan &amp; Kontak Sekretariat
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Butuh bantuan pengisian formulir atau informasi persyaratan SPMB?
            Hubungi kami:
          </p>

          <ul className="mt-4 space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1A235C]"
                strokeWidth={1.75}
              />
              <span className="leading-relaxed">
                Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Panjang, Bandar
                Lampung 35243
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone
                className="h-4 w-4 shrink-0 text-[#1A235C]"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">Telp: (0721) 31944</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone
                className="h-4 w-4 shrink-0 text-emerald-600"
                strokeWidth={1.75}
              />
              <span className="font-semibold text-slate-800 tabular-nums">
                WA: 0812-7249-733 (Ms. Dea)
              </span>
            </li>
          </ul>

          <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <a
              href="https://wa.me/628127249733"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Chat WhatsApp Sekretariat</span>
            </a>

            {onSwitchTab ? (
              <button
                type="button"
                onClick={() => onSwitchTab("alur-syarat")}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#1A235C] transition hover:border-blue-200 hover:bg-blue-50"
              >
                <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Lihat Alur &amp; Persyaratan</span>
              </button>
            ) : (
              <Link
                href="/spmb?tab=alur-syarat"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#1A235C] transition hover:border-blue-200 hover:bg-blue-50"
              >
                <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Lihat Alur &amp; Persyaratan</span>
              </Link>
            )}
          </div>
        </div>
      </ScrollReveal>
    </aside>
  );
}
