import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F5F7FB] p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-[#003696] uppercase">
          404
        </p>
        <h1 className="mt-2 text-xl font-extrabold text-slate-900">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
          Tautan yang Anda buka tidak tersedia atau telah dipindahkan.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#003696] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#002875]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/spmb"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#F5F7FB] px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Portal SPMB</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
