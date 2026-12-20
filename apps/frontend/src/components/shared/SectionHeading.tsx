import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface SectionHeadingProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  bordered?: boolean;
}

export function SectionHeading({
  icon: Icon,
  title,
  subtitle,
  rightSlot,
  bordered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 ${
        bordered ? "border-b border-slate-100 pb-4" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003696] text-white shadow-xs">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <div>
          <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
            {title}
          </h2>
          {subtitle ? (
            <p className="text-xs text-slate-500">{subtitle}</p>
          ) : null}
        </div>
      </div>

      {rightSlot ? <div>{rightSlot}</div> : null}
    </div>
  );
}
