import { AlertCircle } from "lucide-react";

export const INPUT_BASE_CLASS =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#003696] focus:outline-none focus:ring-2 focus:ring-[#003696]/10 transition";

export const INPUT_ERROR_CLASS =
  "w-full rounded-xl border border-rose-400 bg-rose-50/20 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/15 transition";

export function FieldLabel({
  htmlFor,
  label,
  required = false,
}: {
  htmlFor?: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-[13px]"
    >
      {label}
      {required ? <span className="ml-1 text-rose-500">*</span> : null}
    </label>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-rose-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
      <span>{message}</span>
    </p>
  );
}
