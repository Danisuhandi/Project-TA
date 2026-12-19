import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PageSectionHeaderProps {
  badgeLabel: string;
  badgeIcon: LucideIcon;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}

export function PageSectionHeader({
  badgeLabel,
  badgeIcon: Icon,
  title,
  subtitle,
  rightSlot,
  className = "",
}: PageSectionHeaderProps) {
  return (
    <ScrollReveal variant="fade-up" delay={0} duration={420}>
      <header
        className={`flex flex-wrap items-end justify-between gap-3 text-left ${className}`}
      >
        <div>
          <Badge variant="subtle" className="px-3 py-1 text-xs font-semibold">
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{badgeLabel}</span>
          </Badge>

          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
              {subtitle}
            </p>
          ) : null}
        </div>

        {rightSlot ? <div>{rightSlot}</div> : null}
      </header>
    </ScrollReveal>
  );
}
