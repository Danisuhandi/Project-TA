"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Clock, MapPin, UserRound } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import {
  EKSKUL_ICON_MAP,
  EKSKUL_THEME_STYLES,
  EXTRACURRICULARS_LIST,
  EXTRACURRICULARS_PER_PAGE,
} from "./data/extracurriculars-data";

export function EkskulTab() {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(EXTRACURRICULARS_LIST.length / EXTRACURRICULARS_PER_PAGE)
  );
  const startIndex = (page - 1) * EXTRACURRICULARS_PER_PAGE;
  const endIndex = Math.min(
    startIndex + EXTRACURRICULARS_PER_PAGE,
    EXTRACURRICULARS_LIST.length
  );
  const items = EXTRACURRICULARS_LIST.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const ItemIcon = EKSKUL_ICON_MAP[item.icon];
          const themeStyle = EKSKUL_THEME_STYLES[item.theme];
          return (
            <ScrollReveal
              key={`${item.id}-p${page}`}
              variant="fade-up"
              delay={index * 70}
              duration={480}
              className="h-full"
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all hover:border-[#003696]/45 hover:shadow-md sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border ${themeStyle.iconBox}`}
                    >
                      {item.logoUrl ? (
                        <Image
                          src={item.logoUrl}
                          alt={`Logo ${item.name}`}
                          width={36}
                          height={36}
                          unoptimized
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <ItemIcon className="h-5 w-5" strokeWidth={1.75} />
                      )}
                    </span>

                    <span
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${themeStyle.badge}`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base leading-snug font-extrabold text-slate-900">
                    {item.name}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
                  <li className="flex items-start gap-2.5 text-slate-600">
                    <UserRound
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span className="leading-snug">{item.advisor}</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-600">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span className="leading-snug tabular-nums">
                      {item.schedule}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-600">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span className="leading-snug">{item.location}</span>
                  </li>
                  <li className="flex items-start gap-2.5 font-semibold text-emerald-700">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      strokeWidth={1.75}
                    />
                    <span className="leading-snug">{item.achievement}</span>
                  </li>
                </ul>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      <PaginationBar
        currentPage={page}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={EXTRACURRICULARS_LIST.length}
        itemLabel="cabang ekstrakurikuler"
        onPageChange={setPage}
        ariaLabel="Navigasi halaman ekstrakurikuler"
      />
    </div>
  );
}
