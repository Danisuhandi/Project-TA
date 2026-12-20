"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface AdminSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface AdminSelectProps<T extends string = string> {
  value: T;
  options: readonly AdminSelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: "sm" | "default";
  className?: string;
}

export function AdminSelect<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  size = "default",
  className = "",
}: AdminSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const heightClass = size === "sm" ? "h-8 text-xs" : "h-9 text-xs sm:text-sm";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F1F5F9] px-3 font-medium text-slate-800 transition-colors outline-none hover:bg-slate-200/70 focus-visible:border-[#003696] focus-visible:ring-2 focus-visible:ring-[#003696]/25 ${heightClass}`}
      >
        <span className="truncate">{selected?.label ?? ""}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2}
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute left-0 z-50 mt-1.5 min-w-full overflow-hidden rounded-lg bg-white p-1 shadow-md ring-1 ring-slate-900/10"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value || "__all__"}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`relative flex min-h-9 w-full cursor-pointer items-center rounded-md py-1.5 pr-8 pl-2.5 text-left text-xs transition-colors sm:text-sm ${
                  isSelected
                    ? "bg-[#003696]/8 font-semibold text-[#003696]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected ? (
                  <Check
                    className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#003696]"
                    strokeWidth={2.4}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
