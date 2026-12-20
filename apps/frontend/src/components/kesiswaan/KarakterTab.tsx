import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  DAILY_HABITUATION_ITEMS,
  KARAKTER_5S_ITEMS,
} from "./data/rules-karakter-data";

export function KarakterTab() {
  return (
    <div>
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {KARAKTER_5S_ITEMS.map((pillar, index) => (
          <ScrollReveal
            key={pillar.title}
            variant="fade-up"
            delay={index * 65}
            duration={500}
            className="h-full"
          >
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-xs font-extrabold text-[#003696] tabular-nums">
                {pillar.letter}
              </span>
              <h3 className="mt-3.5 text-base font-extrabold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {pillar.desc}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal variant="fade-up" delay={140} duration={550}>
        <div className="mt-5 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs">
          <span className="inline-flex w-fit rounded-md border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            Program Pembiasaan Harian &amp; Rohani
          </span>
          <h3 className="mt-3 text-base font-extrabold text-slate-900 sm:text-lg">
            Membentuk Pribadi Takut akan Tuhan, Disiplin &amp; Peduli Sesama
          </h3>

          <ul className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {DAILY_HABITUATION_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  strokeWidth={1.75}
                />
                <span className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </div>
  );
}
