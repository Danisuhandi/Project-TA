import Image from "next/image";
import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-gradient-to-b from-[#132559] via-[#101F4D] to-[#0C173B] text-white">
      {/* Area Utama Footer Seimbang */}
      <div className="mx-auto flex max-w-[1380px] flex-col gap-8 px-4 py-9 sm:px-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
        {/* Sisi Kiri: Identitas Sekolah */}
        <div className="flex flex-col items-center text-center lg:max-w-md lg:items-start lg:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Image
              src="/images/P1RB.png"
              alt="Logo SD My Dolphin Christian School"
              width={44}
              height={44}
              unoptimized
              className="h-11 w-11 shrink-0 object-contain"
            />
            <div>
              <p className="text-sm leading-snug font-bold text-white sm:text-base">
                SD My Dolphin Christian School
              </p>
              <p className="mt-0.5 text-xs text-blue-200/75">
                Kota Bandar Lampung
              </p>
            </div>
          </div>

          <p className="mt-3.5 text-xs leading-relaxed text-blue-100/80 sm:text-[13px]">
            Pendidikan dasar berkarakter Kristiani, cerdas, dan berdaya saing di
            Kota Bandar Lampung.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-blue-100">
              <ShieldCheck
                className="h-3.5 w-3.5 text-blue-200"
                strokeWidth={1.75}
              />
              <span>Terakreditasi B</span>
            </span>
            <span className="inline-flex items-center rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-blue-100 tabular-nums">
              SPMB TA 2027/2028
            </span>
          </div>
        </div>

        {/* Sisi Kanan: Sekretariat & Lokasi (Grid Ringkas 2 Kolom) */}
        <div className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 lg:max-w-[580px]">
          <h3 className="text-center text-xs font-semibold tracking-wider text-white uppercase lg:text-left">
            Sekretariat &amp; Lokasi
          </h3>

          <div className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs text-blue-100/85 sm:grid-cols-2 sm:text-[13px]">
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-200/80"
                strokeWidth={1.75}
              />
              <span className="leading-relaxed">
                Jl. Selat Malaka 3 Gg. Selat Sunda IV No. 9, Panjang Selatan,
                Kec. Panjang, Kota Bandar Lampung, Lampung
              </span>
            </div>

            <a
              href="tel:08127249733"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-blue-200/80"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">0812-7249-733</span>
            </a>

            <a
              href="mailto:info@sdmydolphin.sch.id"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-blue-200/80"
                strokeWidth={1.75}
              />
              <span className="truncate">info@sdmydolphin.sch.id</span>
            </a>

            <div className="inline-flex items-center gap-2.5">
              <Globe
                className="h-4 w-4 shrink-0 text-blue-200/80"
                strokeWidth={1.75}
              />
              <span>sdmydolphin.sch.id</span>
            </div>

            <div className="inline-flex items-center gap-2.5">
              <Clock
                className="h-4 w-4 shrink-0 text-blue-200/80"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">
                Senin sampai Jumat, 07.30 - 15.00 WIB
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Hak Cipta Paling Bawah */}
      <div className="border-t border-white/10 bg-[#091230] py-3.5 text-center text-xs text-blue-200/70">
        <div className="mx-auto flex max-w-[1380px] items-center justify-center px-4 sm:px-6 lg:px-8">
          © 2026 SD My Dolphin Christian School. Hak Cipta Dilindungi
          Undang-Undang.
        </div>
      </div>
    </footer>
  );
}
