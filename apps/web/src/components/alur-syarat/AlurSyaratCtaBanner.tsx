import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface AlurSyaratCtaBannerProps {
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function AlurSyaratCtaBanner({
  onSwitchTab,
}: AlurSyaratCtaBannerProps) {
  return (
    <ScrollReveal variant="fade-up" delay={120} duration={550}>
      <div className="relative mt-10 flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#1E3A8A]/25 bg-gradient-to-br from-[#0F1E4A] via-[#152963] to-[#1C357C] p-6 text-white shadow-md sm:p-8 lg:flex-row lg:items-center">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-lg leading-snug font-extrabold text-white sm:text-xl">
            Berkas Sudah Siap? Mulai Pendaftaran Sekarang
          </h2>
          <p className="mt-2 text-xs text-blue-200/80">
            Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Panjang, Bandar
            Lampung 35243
          </p>
        </div>

        <div className="relative z-10 flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {onSwitchTab ? (
            <button
              type="button"
              onClick={() => onSwitchTab("daftar")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#132559] shadow-sm transition hover:bg-blue-50 sm:text-sm"
            >
              <span>Daftar SPMB Sekarang</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          ) : (
            <Link
              href="/spmb?tab=daftar"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#132559] shadow-sm transition hover:bg-blue-50 sm:text-sm"
            >
              <span>Daftar SPMB Sekarang</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          )}

          {onSwitchTab ? (
            <button
              type="button"
              onClick={() => onSwitchTab("cek-status")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/15 sm:text-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span>Cek Status Pendaftaran</span>
            </button>
          ) : (
            <Link
              href="/spmb?tab=cek-status"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/15 sm:text-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span>Cek Status Pendaftaran</span>
            </Link>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}
