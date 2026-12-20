"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, UserRound, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MEDIA_ASSETS } from "@/lib/media-assets";

export interface TeacherStaffItem {
  id: string;
  name: string;
  photoUrl?: string;
}

export const TEACHERS_DATA: TeacherStaffItem[] = [
  {
    id: "guru-1",
    name: "Edgy Christinaningrat, S.IP.,MM",
    photoUrl: MEDIA_ASSETS.staff.edgyChristinaningrat,
  },
  {
    id: "guru-2",
    name: "Febriany, S.Pd.",
    photoUrl: MEDIA_ASSETS.staff.febriany,
  },
  {
    id: "guru-3",
    name: "Aditya Pratama Sihotang",
    photoUrl: MEDIA_ASSETS.staff.adityaPratama,
  },
  {
    id: "guru-4",
    name: "Jessica",
    photoUrl: MEDIA_ASSETS.staff.jessica,
  },
];

const MARQUEE_TRACK_ITEMS: TeacherStaffItem[] = [
  ...TEACHERS_DATA,
  ...TEACHERS_DATA,
];

function TeacherCard({
  item,
  fullWidth = false,
}: {
  item: TeacherStaffItem;
  fullWidth?: boolean;
}) {
  return (
    <div
      className={`${
        fullWidth ? "w-full" : "w-[148px] shrink-0 sm:w-[188px]"
      } flex flex-col rounded-2xl bg-white p-2 shadow-[0_6px_22px_-12px_rgba(0,54,150,0.14)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-2.5`}
    >
      <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-slate-100">
        {item.photoUrl ? (
          <Image
            src={item.photoUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 148px, 188px"
            className="object-cover object-top"
          />
        ) : (
          <UserRound
            className="h-12 w-12 text-slate-400"
            strokeWidth={1.75}
          />
        )}
      </div>

      <div className="flex min-h-[48px] flex-1 items-center justify-center px-1 pt-2.5 pb-1 text-center">
        <p className="line-clamp-2 text-xs leading-snug font-semibold text-slate-900">
          {item.name}
        </p>
      </div>
    </div>
  );
}

export function TeachersStaffSection() {
  const [directoryOpen, setDirectoryOpen] = useState(false);

  return (
    <section
      id="guru-staf"
      className="w-full scroll-mt-24 bg-[#F5F7FB] pb-10 sm:pb-16"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#003696] uppercase">
                Tenaga Pendidik
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Dewan Guru &amp; Staf Sekolah
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#003696] transition-colors hover:text-[#002875] sm:text-sm"
            >
              <span>Lihat Semua</span>
              <ChevronRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={100}>
          <div className="relative overflow-hidden py-1.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F5F7FB] to-transparent sm:w-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F5F7FB] to-transparent sm:w-14"
            />

            <div className="animate-teacher-marquee">
              <div className="flex shrink-0 items-stretch gap-4 pr-4">
                {MARQUEE_TRACK_ITEMS.map((item, idx) => (
                  <TeacherCard key={`a-${idx}-${item.id}`} item={item} />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-stretch gap-4 pr-4"
              >
                {MARQUEE_TRACK_ITEMS.map((item, idx) => (
                  <TeacherCard key={`b-${idx}-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <Dialog open={directoryOpen} onOpenChange={setDirectoryOpen}>
        <DialogContent className="max-h-[85dvh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-y-auto border-none bg-white p-0 shadow-2xl sm:max-w-4xl">
          <DialogHeader className="border-b border-slate-100 px-4 py-4 pr-12 sm:px-6">
            <DialogTitle className="flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
              <Users className="h-5 w-5 text-[#003696]" strokeWidth={1.9} />
              <span>Direktori Dewan Guru &amp; Staf</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Tenaga pendidik SD My Dolphin Christian School Bandar Lampung.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-[#F5F7FB] p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
              {TEACHERS_DATA.map((item) => (
                <TeacherCard key={item.id} item={item} fullWidth />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
