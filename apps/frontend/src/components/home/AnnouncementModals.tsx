"use client";

import { ArrowRight, Calendar, Newspaper, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  SCHOOL_ANNOUNCEMENTS,
  type AnnouncementItem,
} from "./data/announcements-data";

interface AnnouncementModalsProps {
  showAllModal: boolean;
  onShowAllChange: (open: boolean) => void;
  selectedItem: AnnouncementItem | null;
  onSelectItem: (item: AnnouncementItem | null) => void;
}

export function AnnouncementModals({
  showAllModal,
  onShowAllChange,
  selectedItem,
  onSelectItem,
}: AnnouncementModalsProps) {
  return (
    <>
      <Dialog open={showAllModal} onOpenChange={onShowAllChange}>
        <DialogContent className="max-h-[85dvh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto border border-zinc-200 bg-white p-4 sm:max-w-2xl sm:p-7">
          <DialogHeader className="border-b border-zinc-200 pb-4 pr-8">
            <DialogTitle className="flex items-center gap-2.5 text-lg font-bold text-zinc-950">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                <Newspaper className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span>Semua Warta &amp; Pengumuman Sekolah</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-500">
              Informasi terbaru SD My Dolphin Christian School
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-3">
            {SCHOOL_ANNOUNCEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="default" className="text-[11px]">
                      {item.category}
                    </Badge>
                    {item.isNew ? (
                      <Badge
                        variant="success"
                        className="text-[10px] uppercase"
                      >
                        Terbaru
                      </Badge>
                    ) : null}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 tabular-nums">
                    <Calendar
                      className="h-3.5 w-3.5 text-zinc-400"
                      strokeWidth={1.75}
                    />
                    {item.date}
                  </span>
                </div>

                <h4 className="mt-2.5 text-sm font-bold text-zinc-950">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onShowAllChange(false);
                    onSelectItem(item);
                  }}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-zinc-900 hover:underline"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onShowAllChange(false)}
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Tutup</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) onSelectItem(null);
        }}
      >
        <DialogContent className="max-h-[85dvh] w-[calc(100vw-1.5rem)] max-w-lg overflow-y-auto border border-zinc-200 bg-white p-4 sm:max-w-lg sm:p-7">
          {selectedItem ? (
            <>
              <DialogHeader className="pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" className="text-[11px]">
                    {selectedItem.category}
                  </Badge>
                  {selectedItem.isNew ? (
                    <Badge variant="success" className="text-[10px] uppercase">
                      Terbaru
                    </Badge>
                  ) : null}
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 tabular-nums">
                    <Calendar
                      className="h-3.5 w-3.5 text-zinc-400"
                      strokeWidth={1.75}
                    />
                    {selectedItem.date}
                  </span>
                </div>

                <DialogTitle className="mt-3 text-lg leading-snug font-bold text-zinc-950">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-relaxed font-medium text-zinc-700">
                  {selectedItem.summary}
                </DialogDescription>
              </DialogHeader>

              <p className="text-sm leading-relaxed text-zinc-600">
                {selectedItem.content}
              </p>

              <div className="mt-4 flex justify-end border-t border-zinc-100 pt-4">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onSelectItem(null)}
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Tutup</span>
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
