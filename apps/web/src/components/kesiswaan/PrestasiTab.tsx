"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import {
  ACHIEVEMENTS_LIST,
  getRankBadgeClass,
  PRESTASI_PER_PAGE,
  type AchievementItem,
} from "./data/achievements-data";

interface PrestasiTabProps {
  onSelectAchievement: (item: AchievementItem) => void;
}

export function PrestasiTab({ onSelectAchievement }: PrestasiTabProps) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(ACHIEVEMENTS_LIST.length / PRESTASI_PER_PAGE)
  );
  const startIndex = (page - 1) * PRESTASI_PER_PAGE;
  const endIndex = Math.min(
    startIndex + PRESTASI_PER_PAGE,
    ACHIEVEMENTS_LIST.length
  );
  const items = ACHIEVEMENTS_LIST.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <ScrollReveal
            key={`${item.id}-p${page}`}
            variant="fade-up"
            delay={index * 60}
            duration={480}
            className="h-full"
          >
            <article
              role="button"
              tabIndex={0}
              onClick={() => onSelectAchievement(item)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectAchievement(item);
                }
              }}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-md focus:ring-2 focus:ring-[#1A235C]/25 focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#0D1A4B] via-[#1A2D78] to-[#11215B]">
                {item.imageUrl ? (
                  <>
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
                  </>
                ) : (
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={MEDIA_ASSETS.brand.logo}
                        alt="Logo SD My Dolphin Christian School"
                        width={36}
                        height={36}
                        unoptimized
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="mt-2.5 text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                      {item.rank}
                    </p>
                  </div>
                )}

                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold shadow-xs ${getRankBadgeClass(
                      item.rank
                    )}`}
                  >
                    {item.rank}
                  </span>
                  <span className="rounded-md bg-slate-950/85 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                    {item.year}
                  </span>
                </div>

                <span className="absolute bottom-3 left-3 z-20 rounded-md border border-white/15 bg-[#132559]/95 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <h3 className="line-clamp-2 text-sm leading-snug font-extrabold text-slate-900 transition-colors group-hover:text-[#1A235C]">
                  {item.title}
                </h3>

                <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-[11.5px] text-slate-600">
                  <li className="flex min-w-0 items-center gap-2">
                    <UserRound
                      className="h-3.5 w-3.5 shrink-0 text-[#1A235C]"
                      strokeWidth={1.75}
                    />
                    <span className="truncate font-semibold text-slate-700">
                      {item.studentName}
                    </span>
                  </li>
                  <li className="flex min-w-0 items-center gap-2">
                    <Building2
                      className="h-3.5 w-3.5 shrink-0 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span className="truncate">{item.organizer}</span>
                  </li>
                  <li className="flex min-w-0 items-center gap-2">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                      strokeWidth={1.75}
                    />
                    <span className="truncate font-medium text-emerald-700">
                      {item.level}
                    </span>
                  </li>
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <PaginationBar
        currentPage={page}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={ACHIEVEMENTS_LIST.length}
        itemLabel="prestasi siswa"
        onPageChange={setPage}
        ariaLabel="Navigasi halaman prestasi siswa"
      />

      <ScrollReveal variant="fade-up" delay={140} duration={500}>
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F1E4A] via-[#152963] to-[#1C357C] p-6 text-white shadow-md sm:p-7">
          <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center">
              <div className="h-13 w-13 shrink-0 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px] shadow-sm sm:h-14 sm:w-14">
                <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#132559]/75">
                  <InstagramIcon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                  <Sparkles
                    className="h-3 w-3 text-amber-300"
                    strokeWidth={1.75}
                  />
                  <span>Galeri Resmi Sekolah</span>
                </span>
                <h3 className="mt-1.5 text-base leading-snug font-extrabold text-white sm:text-lg">
                  Lihat Prestasi &amp; Kegiatan Lainnya
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-blue-100/85 sm:text-sm">
                  Dokumentasi kejuaraan dan kegiatan siswa di{" "}
                  <span className="font-bold text-white">
                    @mydolphinchristianschool_
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="https://www.instagram.com/mydolphinchristianschool_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-[#1A235C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 active:translate-y-0 sm:text-sm lg:w-auto"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#DD2A7B]" />
                <span>Kunjungi Instagram</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
