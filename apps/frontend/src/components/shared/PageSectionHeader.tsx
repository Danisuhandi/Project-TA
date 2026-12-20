import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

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
    <header
      className={`flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 pb-4 text-left ${className}`}
    >
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-wider text-[#003696] uppercase">
          {badgeLabel}
        </p>
        <h1 className="mt-1 text-xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
            {subtitle}
          </p>
        ) : null}
      </div>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </header>
  );
}
