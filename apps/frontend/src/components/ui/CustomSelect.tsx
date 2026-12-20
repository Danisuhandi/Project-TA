"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface CustomSelectProps<T extends string = string> {
  id?: string;
  value: T;
  options: readonly CustomSelectOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  ariaLabel?: string;
  size?: "sm" | "default" | "lg";
  invalid?: boolean;
  className?: string;
}

export function CustomSelect<T extends string = string>({
  id,
  value,
  options,
  onChange,
  placeholder = "Pilih opsi...",
  ariaLabel,
  size = "default",
  invalid = false,
  className = "",
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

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

  const sizeClass =
    size === "sm"
      ? "h-8 rounded-lg px-2.5 text-xs"
      : size === "lg"
        ? "h-11 rounded-xl px-3.5 text-sm"
        : "h-9 rounded-lg px-3 text-xs sm:text-sm";

  const surfaceClass = invalid
    ? "border-rose-300 bg-rose-50/40 focus-visible:border-rose-500 focus-visible:ring-rose-500/20"
    : "border-slate-200 bg-[#F5F7FB] hover:bg-slate-100/90 focus-visible:border-[#003696] focus-visible:bg-white focus-visible:ring-[#003696]/20";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 border font-medium transition-colors outline-none focus-visible:ring-2 ${sizeClass} ${surfaceClass} ${
          selected ? "text-slate-900" : "text-slate-400"
        }`}
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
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
          className="absolute left-0 z-50 mt-1.5 max-h-60 min-w-full overflow-y-auto rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-900/10"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value || "__empty__"}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`relative flex min-h-9 w-full cursor-pointer items-center rounded-lg py-1.5 pr-8 pl-2.5 text-left text-xs transition-colors sm:text-sm ${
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
