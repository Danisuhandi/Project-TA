"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, Home, RefreshCw } from "lucide-react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F5F7FB] p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          <AlertCircle className="h-6 w-6" strokeWidth={2} />
        </div>
        <h1 className="mt-4 text-lg font-extrabold text-slate-900">
          Terjadi Kendala Sementara
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
          Halaman tidak dapat dimuat saat ini. Silakan muat ulang atau kembali
          ke beranda.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#002875]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Coba Lagi</span>
          </button>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#F5F7FB] px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
