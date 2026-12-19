import { ListOrdered } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ADMISSION_STEPS } from "./data/alur-syarat-data";

export function AdmissionStepsGrid({ embedded }: { embedded: boolean }) {
  return (
    <div className={embedded ? "mt-6" : "mt-8"}>
      <ScrollReveal variant="fade-up" delay={60} duration={500}>
        <SectionHeading icon={ListOrdered} title="Alur Pendaftaran SPMB Online" />
      </ScrollReveal>

      <div className="mt-5 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {ADMISSION_STEPS.map((step, index) => {
          const StepIcon = step.icon;
          return (
            <ScrollReveal
              key={step.number}
              variant="fade-up"
              delay={index * 70}
              duration={500}
              className="h-full"
            >
              <article className="flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1A235C] tabular-nums">
                    {step.number}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50 text-[#1A235C]">
                    <StepIcon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>

                <h3 className="mt-4 text-sm leading-snug font-extrabold text-slate-900 sm:text-[15px]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
