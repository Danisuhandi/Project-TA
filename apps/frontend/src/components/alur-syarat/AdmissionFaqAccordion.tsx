"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ADMISSION_FAQ } from "./data/alur-syarat-data";

export function AdmissionFaqAccordion() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    ADMISSION_FAQ[0].id
  );

  return (
    <div className="mt-10">
      <ScrollReveal variant="fade-up" delay={0} duration={500}>
        <SectionHeading
          icon={HelpCircle}
          title="Pertanyaan yang Sering Diajukan (FAQ)"
        />
      </ScrollReveal>

      <div className="mt-5 space-y-3">
        {ADMISSION_FAQ.map((faq, index) => {
          const isOpen = openFaqId === faq.id;
          return (
            <ScrollReveal
              key={faq.id}
              variant="fade-up"
              delay={index * 60}
              duration={480}
            >
              <div
                className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition-colors ${
                  isOpen ? "border-blue-200" : "border-slate-200/85"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                  }
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70 sm:px-6"
                >
                  <span className="text-xs leading-snug font-extrabold text-slate-900 sm:text-sm">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#003696] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    strokeWidth={2}
                  />
                </button>

                {isOpen ? (
                  <div className="border-t border-slate-100 px-5 pt-1 pb-4 sm:px-6">
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-[13.5px]">
                      {faq.answer}
                    </p>
                  </div>
                ) : null}
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
