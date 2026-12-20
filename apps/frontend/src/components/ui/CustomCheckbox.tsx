"use client";

import { Check } from "lucide-react";

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  alignTop?: boolean;
  className?: string;
}

export function CustomCheckbox({
  checked,
  onChange,
  children,
  alignTop = false,
  className = "",
}: CustomCheckboxProps) {
  return (
    <label
      className={`inline-flex cursor-pointer select-none gap-2.5 ${
        alignTop ? "items-start" : "items-center"
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#003696]/30 ${
          alignTop ? "mt-0.5" : ""
        } ${
          checked
            ? "border-[#003696] bg-[#003696] text-white"
            : "border-slate-300 bg-white text-transparent hover:border-[#003696]/60"
        }`}
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  );
}
