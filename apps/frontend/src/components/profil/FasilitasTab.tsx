"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import {
  FACILITIES_LIST,
  FACILITIES_PER_PAGE,
  FACILITY_ICON_MAP,
} from "./data/profil-data";

export function FasilitasTab() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(FACILITIES_LIST.length / FACILITIES_PER_PAGE);
  const startIndex = (page - 1) * FACILITIES_PER_PAGE;
  const endIndex = Math.min(
    startIndex + FACILITIES_PER_PAGE,
    FACILITIES_LIST.length
  );
  const items = FACILITIES_LIST.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((facility, index) => {
          const FacilityIcon = FACILITY_ICON_MAP[facility.icon];
          return (
            <ScrollReveal
              key={`${facility.id}-p${page}`}
              variant="fade-up"
              delay={index * 65}
              duration={480}
              className="h-full"
            >
              <div className="flex h-full min-h-[132px] flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50 text-[#003696]">
                    <FacilityIcon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold whitespace-nowrap text-[#003696]">
                    {facility.badge}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm leading-snug font-extrabold text-slate-900 sm:text-[15px]">
                    {facility.title}
                  </h3>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <PaginationBar
        currentPage={page}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={FACILITIES_LIST.length}
        itemLabel="fasilitas sarana"
        onPageChange={setPage}
        ariaLabel="Navigasi halaman fasilitas sekolah"
      />
    </div>
  );
}
