import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  ACHIEVEMENT_ICON_MAP,
  ACHIEVEMENT_ITEMS,
  ACHIEVEMENT_SUMMARY,
} from "./data/achievements-summary-data";

export function AchievementBannerCard() {
  return (
    <ScrollReveal variant="fade-up" delay={80}>
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_10px_34px_-14px_rgba(0,54,150,0.14)] lg:grid-cols-12">
        {/* Panel Kiri: Royal Blue Konsisten dengan Hero (#003696) */}
        <div className="flex flex-col justify-between bg-[#003696] p-5 text-white sm:p-8 lg:col-span-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-sky-200 uppercase">
              Capaian Siswa
            </p>
            <p className="mt-3 text-4xl leading-none font-extrabold tracking-tight text-white tabular-nums sm:mt-4 sm:text-6xl">
              {ACHIEVEMENT_SUMMARY.total}
            </p>
            <p className="mt-2 text-sm font-bold text-white sm:text-base">
              {ACHIEVEMENT_SUMMARY.label}
            </p>
            <p className="mt-1 text-xs text-blue-100/85">
              {ACHIEVEMENT_SUMMARY.breakdown}
            </p>
          </div>

          <a
            href="https://www.instagram.com/mydolphinchristianschool_"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-white/95 underline decoration-white/40 underline-offset-4 transition hover:text-sky-100 hover:decoration-white sm:mt-7"
          >
            <span>Lihat galeri prestasi di Instagram</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </a>
        </div>

        {/* Panel Kanan: Daftar Prestasi Ringkas Satu Warna Aksen */}
        <div className="p-5 sm:p-8 lg:col-span-8">
          <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-xl">
            Prestasi Akademik, Olahraga &amp; Seni
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
            {ACHIEVEMENT_ITEMS.map((item) => {
              const Icon = ACHIEVEMENT_ICON_MAP[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl bg-[#F5F8FF] p-3 sm:gap-3.5 sm:p-3.5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#003696]/10 text-[#003696]">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm leading-snug font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
