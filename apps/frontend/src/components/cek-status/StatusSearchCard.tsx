"use client";

import type { FormEvent, RefObject } from "react";
import { Search, SearchCheck, X } from "lucide-react";
import type { SerializedRegistration } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DEMO_QUICK_CHIPS } from "./data/demo-registrations";

interface StatusSearchCardProps {
  embedded: boolean;
  query: string;
  isSearching: boolean;
  hasSearched: boolean;
  activeRegNo?: string;
  latestLocalRecord: SerializedRegistration | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (val: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onQuickPick: (regNo: string) => void;
  onClear: () => void;
}

export function StatusSearchCard({
  embedded,
  query,
  isSearching,
  hasSearched,
  activeRegNo,
  latestLocalRecord,
  searchInputRef,
  onQueryChange,
  onSubmit,
  onQuickPick,
  onClear,
}: StatusSearchCardProps) {
  return (
    <ScrollReveal variant="fade-up" delay={80} duration={500}>
      <div
        className={`${
          embedded ? "mt-6 sm:mt-8" : "mt-5 sm:mt-6"
        } rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs sm:p-6 print:hidden`}
      >
        <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400"
              strokeWidth={1.9}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Contoh: SPMB-2026-00101 atau Nama Calon Siswa..."
              aria-label="Cari Nomor Registrasi SPMB, Nama Calon Siswa, atau Nomor WhatsApp"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pr-11 pl-11 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1A235C] focus:bg-white focus:ring-2 focus:ring-[#1A235C]/15 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={onClear}
                aria-label="Bersihkan pencarian"
                className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#002875] disabled:opacity-60 sm:w-auto"
          >
            <SearchCheck className="h-4 w-4" strokeWidth={2} />
            <span>{isSearching ? "Mencari..." : "Cek Status"}</span>
          </button>
        </form>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">Uji cepat:</span>

          {latestLocalRecord ? (
            <button
              type="button"
              onClick={() => onQuickPick(latestLocalRecord.registrationNumber)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-200 bg-gradient-to-r from-blue-50 to-emerald-50 px-3 py-1 text-xs font-semibold text-teal-800 transition-colors hover:border-teal-300 hover:from-blue-100/80 hover:to-emerald-100/80"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>
                Pendaftaran Terbaru Anda ({latestLocalRecord.registrationNumber}
                )
              </span>
            </button>
          ) : null}

          {DEMO_QUICK_CHIPS.map((chip) => {
            const isSelected = hasSearched && activeRegNo === chip.regNo;
            return (
              <button
                key={chip.regNo}
                type="button"
                onClick={() => onQuickPick(chip.regNo)}
                className={
                  isSelected
                    ? "cursor-pointer rounded-full border border-[#1A235C] bg-[#1A235C] px-3 py-1 text-xs font-semibold text-white transition-colors"
                    : "cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-[#1A235C]/40 hover:bg-blue-50/60 hover:text-[#1A235C]"
                }
              >
                {chip.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </ScrollReveal>
  );
}
