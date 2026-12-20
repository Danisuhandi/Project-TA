import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MEDIA_ASSETS } from "@/lib/media-assets";

interface PageSectionHeaderProps {
  badgeLabel: string;
  badgeIcon?: LucideIcon;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}

export function PageSectionHeader({
  badgeLabel,
  title,
  subtitle,
  rightSlot,
  className = "",
}: PageSectionHeaderProps) {
  return (
    <ScrollReveal variant="fade-up" delay={0} duration={420}>
      <header
        className={`relative isolate flex flex-wrap items-end justify-between gap-4 overflow-hidden rounded-2xl bg-[#003696] px-6 py-7 text-left text-white shadow-[0_12px_32px_-16px_rgba(0,54,150,0.45)] sm:px-8 sm:py-8 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={MEDIA_ASSETS.hero.visualSiswaSpmb}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-20 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#002875]/95 via-[#003696]/85 to-[#003696]/65"
        />

        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.14em] text-sky-200 uppercase">
            {badgeLabel}
          </p>

          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              {subtitle}
            </p>
          ) : null}
        </div>

        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </header>
    </ScrollReveal>
  );
}
