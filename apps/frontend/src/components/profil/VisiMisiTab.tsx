import { CheckCircle2, Target } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  EDUCATION_GOALS,
  MISSION_ITEMS,
  VISION_PILLARS,
} from "./data/profil-data";

export function VisiMisiTab() {
  return (
    <div>
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <ScrollReveal
          variant="fade-right"
          delay={80}
          duration={600}
          className="h-full"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
            <div>
              <span className="inline-flex items-center rounded-md border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-[#003696]">
                Visi Sekolah
              </span>
              <p className="mt-4 text-xl leading-snug font-extrabold text-slate-900 sm:text-2xl">
                “Terwujudnya lulusan yang berlandaskan takut akan Tuhan, IPTEK,
                dan seni budaya.”
              </p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                MOTTO SEKOLAH
              </p>
              <p className="mt-1 text-sm font-semibold italic text-[#003696]">
                “Let&rsquo;s Open Your Mind With Us”
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {VISION_PILLARS.map((pillar) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-slate-200/70 bg-slate-50 p-3"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-[#003696]">
                        <PillarIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </div>
                      <p className="mt-2 text-xs leading-snug font-bold text-slate-900">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {pillar.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-left"
          delay={140}
          duration={600}
          className="h-full"
        >
          <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
            <span className="inline-flex items-center rounded-md border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              Misi Sekolah
            </span>

            <ul className="mt-5 space-y-3.5">
              {MISSION_ITEMS.map((mission) => (
                <li key={mission} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    strokeWidth={1.75}
                  />
                  <span className="text-xs leading-relaxed text-slate-600 sm:text-[13.5px]">
                    {mission}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal variant="fade-up" delay={100} duration={600}>
        <div className="mt-6 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs sm:p-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#003696]">
              <Target className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Tujuan Satuan Pendidikan</span>
            </span>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Disusun berdasarkan prinsip SMART dan selaras dengan 8 Dimensi
              Profil Lulusan Kurikulum Merdeka.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {EDUCATION_GOALS.map((goal, index) => (
              <ScrollReveal
                key={goal.number}
                variant="fade-up"
                delay={index * 45}
                duration={480}
                className="h-full"
              >
                <div className="flex h-full items-start gap-3 rounded-xl border border-slate-200/75 bg-slate-50/60 px-4 py-3">
                  <span className="mt-0.5 inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[#003696] text-[11px] font-bold text-white tabular-nums">
                    {goal.number}
                  </span>
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-[13.5px]">
                    {goal.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
