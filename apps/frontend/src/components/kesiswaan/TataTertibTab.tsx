import { CheckCircle2 } from "lucide-react";
import { DISCIPLINE_RULES } from "./data/rules-karakter-data";

export function TataTertibTab() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        {DISCIPLINE_RULES.map((group) => (
          <div
            key={group.id}
            className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
          >
            <h2 className="text-xs font-bold tracking-wider text-[#003696] uppercase">
              {group.badge}
            </h2>

            <ul className="mt-4 space-y-3">
              {group.items.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#003696]"
                    strokeWidth={2}
                  />
                  <span className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {rule}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-xs leading-relaxed text-slate-600 shadow-xs sm:text-[13px]">
        <strong className="font-semibold text-slate-900">
          Disiplin Positif:
        </strong>{" "}
        Pembinaan kedisiplinan mengedepankan pendekatan edukatif tanpa hukuman
        fisik, bekerja sama dengan wali kelas dan orang tua.
      </div>
    </div>
  );
}
