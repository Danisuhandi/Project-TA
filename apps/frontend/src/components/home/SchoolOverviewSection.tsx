import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const SCHOOL_FACTS = [
  {
    label: "Akreditasi",
    value: "B (Baik)",
    note: "NPSN 10814985",
  },
  {
    label: "Jenjang",
    value: "PG, TK & SD",
    note: "Usia dini hingga dasar",
  },
  {
    label: "Kurikulum",
    value: "Kurikulum Merdeka",
    note: "Numerasi, karakter & koding",
  },
  {
    label: "Lokasi",
    value: "Kec. Panjang",
    note: "Kota Bandar Lampung",
  },
] as const;

export function SchoolOverviewSection() {
  return (
    <section
      id="profil"
      className="w-full scroll-mt-24 bg-[#F5F7FB] pt-10 pb-10 sm:pt-16 sm:pb-16"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Kiri: Profil Ringkas Tanpa Pengulangan Hero */}
        <ScrollReveal variant="fade-right" delay={0} className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.14em] text-[#003696] uppercase">
            Tentang Sekolah
          </p>

          <h2 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px]">
            Pendidikan Dasar Berkarakter di Bandar Lampung
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            SD My Dolphin Christian School memadukan Kurikulum Merdeka dengan
            pembinaan karakter Kristiani, budaya 5S, dan pengembangan bakat
            dalam lingkungan belajar yang aman.
          </p>

          <Link
            href="/profil"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#003696] transition-colors hover:text-[#002875]"
          >
            <span>Lihat Profil Lengkap</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
        </ScrollReveal>

        {/* Kanan: 4 Fakta Inti Sekolah (Flat & Bersih) */}
        <ScrollReveal
          variant="fade-left"
          delay={120}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6"
        >
          {SCHOOL_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl bg-white p-4 shadow-[0_6px_24px_-12px_rgba(0,54,150,0.12)] sm:p-5"
            >
              <p className="text-[11px] font-semibold tracking-wider text-[#003696] uppercase">
                {fact.label}
              </p>
              <p className="mt-1.5 text-[15px] leading-snug font-extrabold tracking-tight text-slate-900 sm:text-lg">
                {fact.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{fact.note}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
