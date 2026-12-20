import { ADMISSION_STEPS } from "./data/alur-syarat-data";

export function AdmissionStepsGrid({ embedded }: { embedded: boolean }) {
  return (
    <div className={embedded ? "mt-6" : "mt-8"}>
      <h2 className="text-base font-bold text-slate-900 sm:text-lg">
        Alur Pendaftaran
      </h2>

      <div className="mt-4 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ADMISSION_STEPS.map((step) => (
          <article
            key={step.number}
            className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <span className="inline-flex w-fit rounded-lg bg-[#EEF4FF] px-2.5 py-1 text-xs font-bold text-[#003696] tabular-nums">
              {step.number}
            </span>

            <h3 className="mt-3.5 text-sm leading-snug font-bold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
