import Image from "next/image";
import { Users } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  ORG_COMMITTEE,
  ORG_LEADER,
  ORG_STAFF,
  ORG_STUDENTS,
  ORG_UNITS,
} from "./data/staff-org-data";

function OrgVerticalConnector({
  withNode = true,
  compact = false,
}: {
  withNode?: boolean;
  compact?: boolean;
}) {
  if (!withNode) {
    return (
      <div
        aria-hidden="true"
        className={`flex justify-center ${compact ? "h-6" : "h-8"}`}
      >
        <div className="h-full w-px bg-slate-300" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex flex-col items-center justify-center">
      <div
        className={compact ? "h-3 w-px bg-slate-300" : "h-4 w-px bg-slate-300"}
      />
      <div className="flex h-5 w-3.5 items-center justify-center rounded-full border border-slate-200/90 bg-white">
        <span className="h-2 w-0.5 rounded-full bg-[#003696]" />
      </div>
      <div
        className={compact ? "h-3 w-px bg-slate-300" : "h-4 w-px bg-slate-300"}
      />
    </div>
  );
}

function OrgTreeBranch({
  columns,
  direction,
}: {
  columns: 3 | 4;
  direction: "split" | "merge";
}) {
  const indices = Array.from({ length: columns }, (_, i) => i);
  const gridColsClass = columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const barVerticalPos = direction === "split" ? "top-0" : "bottom-0";

  return (
    <div aria-hidden="true" className={`hidden gap-5 lg:grid ${gridColsClass}`}>
      {indices.map((idx) => {
        const isFirst = idx === 0;
        const isLast = idx === columns - 1;
        const barHorizontalClass = isFirst
          ? "left-1/2 -right-5"
          : isLast
            ? "-left-5 right-1/2"
            : "-left-5 -right-5";

        return (
          <div key={idx} className="relative h-7">
            <div
              className={`absolute ${barVerticalPos} ${barHorizontalClass} h-px bg-slate-300`}
            />
            <div className="mx-auto h-full w-px bg-slate-300" />
          </div>
        );
      })}
    </div>
  );
}

export function StrukturTab() {
  return (
    <div className="rounded-2xl border border-slate-200/85 bg-white px-4 py-8 shadow-xs sm:px-8 sm:py-12">
      <ScrollReveal variant="zoom-in" delay={60} duration={550}>
        <div className="mx-auto w-full max-w-[420px] rounded-2xl bg-[#003696] px-6 py-7 text-center shadow-lg shadow-[#003696]/15">
          <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full shadow-md ring-4 ring-white">
            <Image
              src={ORG_LEADER.photo}
              alt={ORG_LEADER.name}
              fill
              sizes="96px"
              className="object-cover object-top"
            />
          </div>
          <span className="mt-4 inline-flex rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold tracking-wider text-blue-100 uppercase">
            {ORG_LEADER.badge}
          </span>
          <h3 className="mt-2.5 text-lg font-extrabold text-white">
            {ORG_LEADER.name}
          </h3>
          <p className="mt-1 font-mono text-xs tracking-wide text-blue-200/85">
            {ORG_LEADER.identity}
          </p>
        </div>
      </ScrollReveal>

      <OrgVerticalConnector />

      <ScrollReveal variant="fade-up" delay={120} duration={550}>
        <div className="mx-auto w-full max-w-[360px] rounded-2xl border border-blue-200/90 bg-[#F4F8FF] px-6 py-6 text-center">
          {ORG_COMMITTEE.photo ? (
            <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-[#003696]/20 shadow-xs">
              <Image
                src={ORG_COMMITTEE.photo}
                alt={ORG_COMMITTEE.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#003696]/20 bg-white shadow-xs">
              <Users className="h-8 w-8 text-[#003696]" strokeWidth={1.75} />
            </div>
          )}
          <span className="mt-3.5 inline-flex rounded-full bg-blue-100/90 px-3 py-1 text-[11px] font-bold tracking-wider text-[#003696] uppercase">
            {ORG_COMMITTEE.badge}
          </span>
          <h3 className="mt-2 text-base font-extrabold text-slate-900">
            {ORG_COMMITTEE.name}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {ORG_COMMITTEE.subtitle}
          </p>
        </div>
      </ScrollReveal>

      <OrgVerticalConnector compact />
      <OrgTreeBranch columns={4} direction="split" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ORG_STAFF.map((staff, index) => (
          <ScrollReveal
            key={staff.id}
            variant="fade-up"
            delay={index * 80}
            duration={550}
            className="h-full"
          >
            <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-4 py-6 text-center shadow-xs transition-all hover:border-blue-200 hover:shadow-sm">
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-[#003696]/25">
                <Image
                  src={staff.photo}
                  alt={staff.name}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <span className="mt-3.5 inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#003696]">
                {staff.badge}
              </span>
              <h3 className="mt-2 text-sm leading-snug font-extrabold text-slate-900">
                {staff.name}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {staff.identity}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <OrgTreeBranch columns={4} direction="merge" />
      <OrgVerticalConnector compact />
      <OrgTreeBranch columns={3} direction="split" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {ORG_UNITS.map((unit, index) => (
          <ScrollReveal
            key={unit.title}
            variant="fade-up"
            delay={index * 90}
            duration={550}
            className="h-full"
          >
            <div
              className={
                unit.highlighted
                  ? "h-full rounded-2xl border border-blue-200/90 bg-[#F4F8FF] px-5 py-6 text-center"
                  : "h-full rounded-2xl border border-slate-200/90 bg-white px-5 py-6 text-center"
              }
            >
              <span
                className={
                  unit.highlighted
                    ? "inline-flex rounded-md bg-[#003696] px-3 py-1 text-[11px] font-semibold text-white"
                    : "inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                }
              >
                {unit.badge}
              </span>
              <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 sm:text-[15px]">
                {unit.title}
              </h3>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <OrgVerticalConnector withNode={false} />

      <ScrollReveal variant="zoom-in" delay={100} duration={550}>
        <div className="mx-auto w-full max-w-[540px] rounded-2xl border border-emerald-200/90 bg-[#F0FDF7] px-6 py-6 text-center">
          <span className="inline-flex rounded-full bg-emerald-100/90 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
            {ORG_STUDENTS.badge}
          </span>
          <h3 className="mt-2.5 text-base font-extrabold text-slate-900 sm:text-lg">
            {ORG_STUDENTS.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
            {ORG_STUDENTS.subtitle}
          </p>
        </div>
      </ScrollReveal>
    </div>
  );
}
