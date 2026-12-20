import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DISCIPLINE_RULES } from "./data/rules-karakter-data";

export function TataTertibTab() {
  return (
    <div>
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        {DISCIPLINE_RULES.map((group, index) => (
          <ScrollReveal
            key={group.id}
            variant="fade-up"
            delay={index * 90}
            duration={550}
            className="h-full"
          >
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm">
              <span className="inline-flex w-fit rounded-md bg-blue-50 px-3 py-1 text-xs font-bold text-[#1A235C]">
                {group.badge}
              </span>

              <ul className="mt-5 space-y-3.5">
                {group.items.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      strokeWidth={1.75}
                    />
                    <span className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {rule}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal variant="fade-up" delay={140} duration={550}>
        <div className="mt-6 rounded-2xl border border-amber-200/90 bg-[#FFFDF2] px-5 py-4 shadow-2xs sm:px-6 sm:py-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900">
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-amber-600"
              strokeWidth={1.75}
            />
            <h3>Pembinaan Disiplin Positif &amp; Pendampingan Siswa</h3>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-900/80 sm:text-[13px]">
            Pembinaan kedisiplinan mengedepankan pendekatan edukatif dan bebas
            hukuman fisik, bekerja sama dengan wali kelas serta orang tua untuk
            pendampingan karakter siswa.
          </p>
        </div>
      </ScrollReveal>
    </div>
  );
}
