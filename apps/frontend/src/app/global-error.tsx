"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-dvh items-center justify-center bg-[#F5F7FB] p-4 font-sans text-slate-900">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <h1 className="text-lg font-extrabold text-slate-900">
            Layanan Sedang Mengalami Gangguan
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Silakan muat ulang halaman ini beberapa saat lagi.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#003696] px-5 text-sm font-semibold text-white hover:bg-[#002875]"
          >
            Muat Ulang
          </button>
        </div>
      </body>
    </html>
  );
}
