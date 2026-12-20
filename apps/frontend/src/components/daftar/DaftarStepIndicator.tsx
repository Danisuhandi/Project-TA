"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { STEPS_META } from "./data/daftar-constants";
import type { StepNumber } from "./types";

interface DaftarStepIndicatorProps {
  embedded: boolean;
  step: StepNumber;
  maxReachedStep: StepNumber;
  onJumpToStep: (target: StepNumber) => void;
}

export function DaftarStepIndicator({
  embedded,
  step,
  maxReachedStep,
  onJumpToStep,
}: DaftarStepIndicatorProps) {
  return (
    <ScrollReveal variant="fade-up" delay={80} duration={500}>
      <div
        className={`${
          embedded ? "mt-6 sm:mt-8" : "mt-5 sm:mt-6"
        } rounded-2xl border border-slate-200/85 bg-white p-3 shadow-xs sm:p-5`}
      >
        <ol className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
          {STEPS_META.map((item) => {
            const isActive = step === item.number;
            const isCompleted =
              item.number < step ||
              (item.number <= maxReachedStep && item.number !== step);
            const isClickable =
              item.number <= maxReachedStep && item.number !== step;

            return (
              <li key={item.number}>
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => onJumpToStep(item.number)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all sm:gap-3 sm:px-3.5 sm:py-2.5 ${
                    isActive
                      ? "bg-[#003696] text-white shadow-xs"
                      : isCompleted
                        ? "cursor-pointer border border-emerald-200/80 bg-emerald-50/75 text-slate-800 hover:bg-emerald-50"
                        : "cursor-not-allowed border border-slate-200/70 bg-slate-50 text-slate-400"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums sm:h-7 sm:w-7 sm:text-xs ${
                      isActive
                        ? "bg-white text-[#003696]"
                        : isCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" strokeWidth={2.25} />
                    ) : (
                      item.number
                    )}
                  </span>

                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-bold tracking-wider uppercase ${
                        isActive
                          ? "text-blue-200"
                          : isCompleted
                            ? "text-emerald-700"
                            : "text-slate-400"
                      }`}
                    >
                      Langkah {item.number}
                    </p>
                    <p
                      className={`truncate text-xs font-bold sm:text-[13px] ${
                        isActive
                          ? "text-white"
                          : isCompleted
                            ? "text-slate-900"
                            : "text-slate-500"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </ScrollReveal>
  );
}
