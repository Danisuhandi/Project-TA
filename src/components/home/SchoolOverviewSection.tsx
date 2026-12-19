import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const KEUNGGULAN_ITEMS = [
  "Kurikulum Merdeka",
  "Terakreditasi B",
  "Berprestasi & Berkarakter",
] as const;

export function SchoolOverviewSection() {
  return (
    <section
      id="profil"
      className="w-full scroll-mt-24 bg-[#F4F6F9] py-10 sm:py-14"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 xl:gap-16">
        {/* Kolom Kiri — Narasi Utama & Keunggulan Sekolah */}
        <ScrollReveal variant="fade-right" delay={0} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800">
            <ShieldCheck
              className="w-3.5 h-3.5 text-blue-700 shrink-0"
              strokeWidth={1.75}
            />
            <span>Portal Resmi Pendidikan Terakreditasi B</span>
          </div>

          <h2 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Pusat Keunggulan Pendidikan &amp; Smart SPMB Terintegrasi
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            SD Swasta My Dolphin Christian School menyelenggarakan pendidikan
            dasar berlandaskan takut akan Tuhan, IPTEK, dan seni budaya melalui
            Kurikulum Merdeka berbasis Pembelajaran Mendalam (Deep Learning),
            didukung layanan Penerimaan Murid Baru (SPMB) berbasis web yang
            transparan dan mudah diakses.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/spmb?tab=daftar"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B3180] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#14235C] sm:text-sm"
            >
              <span>Daftar SPMB Sekarang</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>

            <Link
              href="/spmb?tab=cek-status"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-5 py-3 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 sm:text-sm"
            >
              <Search
                className="h-4 w-4 text-slate-600"
                strokeWidth={1.75}
              />
              <span>Cek Status Pendaftaran</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
            {KEUNGGULAN_ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </ScrollReveal>

        {/* Kolom Kanan — Kartu Identitas Resmi Sekolah */}
        <ScrollReveal
          variant="fade-left"
          delay={140}
          className="lg:col-span-5 w-full lg:max-w-[460px] lg:ml-auto"
        >
          <div className="rounded-2xl bg-white border border-slate-200/85 shadow-sm p-6">
            {/* Header Kartu */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white p-1.5 shadow-2xs">
                  <Image
                    src="/images/P1RB.png"
                    alt="Logo SD My Dolphin Christian School"
                    width={40}
                    height={40}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-extrabold leading-snug tracking-tight text-slate-900 uppercase">
                    SD MY DOLPHIN CHRISTIAN SCHOOL
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    NPSN 10814985
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-md border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                Aktif
              </span>
            </div>

            <hr className="my-5 border-slate-100" />

            {/* Dua Kotak Informasi Sekolah */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200/60 bg-slate-50/90 p-3.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3180]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Lokasi Sekolah
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec.
                    Panjang, Kota Bandar Lampung
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/60 bg-slate-50/90 p-3.5">
                <BookOpenCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3180]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Kurikulum &amp; Rapor Pendidikan 2025
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Kurikulum Merdeka • Predikat Baik pada Numerasi, Karakter,
                    Keamanan &amp; Kebinekaan
                  </p>
                </div>
              </div>
            </div>

            {/* Blok Biru Tua Bawah — Info SPMB */}
            <div className="mt-4 rounded-xl bg-[#10205A] p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-white tabular-nums">
                  Tahun Ajaran 2027/2028
                </p>
                <span className="rounded-md border border-white/20 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                  SPMB Dibuka
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/90">
                Penyelenggaraan penerimaan murid baru secara daring untuk
                jenjang PG, TK, dan SD dengan layanan verifikasi berkas digital,
                Chatbot AI 24 jam, dan notifikasi otomatis.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
