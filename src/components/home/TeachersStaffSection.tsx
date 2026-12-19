"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, UserRound, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface TeacherStaffItem {
  id: string;
  name: string;
  photoUrl?: string;
}

export const TEACHERS_DATA: TeacherStaffItem[] = [
  {
    id: "guru-1",
    name: "Edgy Christinaningrat, S.IP.,MM",
    photoUrl: "/images/P5.jpeg",
  },
  {
    id: "guru-2",
    name: "Febriany, S.Pd.",
    photoUrl: "/images/P6.jpg",
  },
  {
    id: "guru-3",
    name: "Aditya Pratama Sihotang",
    photoUrl: "/images/P7.jpeg",
  },
  {
    id: "guru-4",
    name: "Jessica",
    photoUrl: "/images/P8.jpg",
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
    <Card
      variant="interactive"
      className={`${
        fullWidth ? "w-full" : "w-[162px] shrink-0 sm:w-[176px]"
      } flex flex-col p-2.5`}
    >
      <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-100">
        {item.photoUrl ? (
          <Image
            src={item.photoUrl}
            alt={item.name}
            fill
            unoptimized
            className="object-cover object-top"
          />
        ) : (
          <UserRound
            className="h-12 w-12 text-zinc-400"
            strokeWidth={1.75}
          />
        )}
      </div>

      <div className="flex min-h-[48px] flex-1 items-center justify-center px-1 pt-2.5 pb-1 text-center">
        <p className="line-clamp-2 text-xs leading-snug font-semibold text-zinc-900">
          {item.name}
        </p>
      </div>
    </Card>
  );
}

export function TeachersStaffSection() {
  const [directoryOpen, setDirectoryOpen] = useState(false);

  return (
    <section
      id="guru-staf"
      className="w-full scroll-mt-24 bg-[#FAFAFB] pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
              Dewan Guru &amp; Staf Sekolah
            </h2>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setDirectoryOpen(true)}
            >
              <span>Lihat Direktori Guru &amp; Staf</span>
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          </div>
        </ScrollReveal>

        {/* Seamless Infinite Horizontal Marquee */}
        <ScrollReveal variant="fade-up" delay={120}>
          <div className="relative overflow-hidden py-1.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FAFAFB] to-transparent sm:w-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FAFAFB] to-transparent sm:w-14"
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

      {/* Modal Direktori Lengkap Guru & Staf */}
      <Dialog open={directoryOpen} onOpenChange={setDirectoryOpen}>
        <DialogContent className="max-h-[86vh] max-w-4xl overflow-y-auto border border-zinc-200 bg-white p-0 sm:max-w-4xl">
          <DialogHeader className="border-b border-zinc-200 px-6 py-4 pr-12">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold text-zinc-950">
              <Users className="h-5 w-5 text-zinc-700" strokeWidth={1.75} />
              <span>Direktori Dewan Guru &amp; Staf Sekolah</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-500">
              Tenaga pendidik dan staf administrasi SD My Dolphin Christian
              School Bandar Lampung.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-[#FAFAFB] p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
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
