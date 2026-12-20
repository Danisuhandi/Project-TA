import { CheckCircle2 } from "lucide-react";
import {
  EDUCATION_GOALS,
  MISSION_ITEMS,
  VISION_PILLARS,
} from "./data/profil-data";

export function VisiMisiTab() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#003696] uppercase">
              Visi Sekolah
            </p>
            <p className="mt-3 text-lg leading-snug font-extrabold text-slate-900 sm:text-xl">
              “Terwujudnya lulusan yang berlandaskan takut akan Tuhan, IPTEK,
              dan seni budaya.”
            </p>
            <p className="mt-2 text-xs font-medium italic text-slate-500">
              Motto: “Let&rsquo;s Open Your Mind With Us”
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-3">
            {VISION_PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-xl bg-[#F5F7FB] p-3">
                <p className="text-xs font-bold text-slate-900">
                  {pillar.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                  {pillar.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <p className="text-xs font-bold tracking-wider text-[#003696] uppercase">
            Misi Sekolah
          </p>

          <ul className="mt-4 space-y-3">
            {MISSION_ITEMS.map((mission) => (
              <li key={mission} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#003696]"
                  strokeWidth={2}
                />
                <span className="text-xs leading-relaxed text-slate-600 sm:text-[13.5px]">
                  {mission}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 sm:text-base">
          Tujuan Satuan Pendidikan
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {EDUCATION_GOALS.map((goal) => (
            <div
              key={goal.number}
              className="flex items-start gap-3 rounded-xl bg-[#F5F7FB] px-4 py-3"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#003696] text-[11px] font-bold text-white tabular-nums">
                {goal.number}
              </span>
              <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                {goal.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
