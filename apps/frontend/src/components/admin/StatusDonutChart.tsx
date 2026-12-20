"use client";

import type { AdminOverviewStats } from "@spmb/shared";

interface StatusDonutChartProps {
  stats: AdminOverviewStats;
}

export function StatusDonutChart({ stats }: StatusDonutChartProps) {
  const radius = 52;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const total = stats.total;

  const segments = [
    {
      label: "Diterima",
      count: stats.diterima,
      color: "#10B981",
      dotClass: "bg-emerald-500",
    },
    {
      label: "Menunggu",
      count: stats.menungguVerifikasi,
      color: "#F59E0B",
      dotClass: "bg-amber-500",
    },
    {
      label: "Perlu Revisi",
      count: stats.perluRevisi,
      color: "#F43F5E",
      dotClass: "bg-rose-500",
    },
  ];

  const acceptedPct = total > 0 ? Math.round((stats.diterima / total) * 100) : 0;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg
          viewBox="0 0 132 132"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label="Distribusi status pendaftaran"
        >
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="#EEF2F8"
            strokeWidth={strokeWidth}
          />
          {total > 0
            ? segments.map((seg) => {
                if (seg.count <= 0) return null;
                const ratio = seg.count / total;
                const dash = ratio * circumference;
                const offset = -cumulativeOffset;
                cumulativeOffset += dash;

                return (
                  <circle
                    key={seg.label}
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${dash} ${circumference}`}
                    strokeDashoffset={offset}
                    strokeLinecap="butt"
                    className="transition-all duration-500"
                  />
                );
              })
            : null}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl leading-none font-extrabold tracking-tight text-slate-900 tabular-nums">
            {total === 0 ? "0" : `${acceptedPct}%`}
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            {total === 0 ? "Pendaftar" : "Diterima"}
          </span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        {segments.map((seg) => {
          const pct = total > 0 ? Math.round((seg.count / total) * 100) : 0;
          return (
            <div key={seg.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-slate-600">
                  <span className={`h-2 w-2 rounded-full ${seg.dotClass}`} />
                  <span>{seg.label}</span>
                </span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {seg.count}{" "}
                  <span className="font-medium text-slate-400">({pct}%)</span>
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  style={{ width: `${pct}%`, backgroundColor: seg.color }}
                  className="h-full rounded-full transition-all duration-500"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
