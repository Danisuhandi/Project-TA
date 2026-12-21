"use client";

import { Megaphone } from "lucide-react";
import { useSiteSettings } from "@/lib/use-site-settings";

export function AnnouncementBanner() {
  const { settings } = useSiteSettings();
  const text = settings.announcementBannerText.trim();

  if (!settings.announcementBannerEnabled || !text) {
    return null;
  }

  return (
    <div className="bg-[#002875] px-4 py-2 text-center text-xs font-medium text-white">
      <div className="mx-auto flex max-w-[1380px] items-center justify-center gap-2">
        <Megaphone className="h-3.5 w-3.5 shrink-0 text-sky-200" strokeWidth={2} />
        <p className="leading-snug">{text}</p>
      </div>
    </div>
  );
}
