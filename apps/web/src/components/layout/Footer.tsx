import Image from "next/image";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { MEDIA_ASSETS } from "@/lib/media-assets";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#003696] text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        {/* Kiri: Identitas Sekolah */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
              <Image
                src={MEDIA_ASSETS.brand.logo}
                alt="Logo SD My Dolphin Christian School"
                width={38}
                height={38}
                unoptimized
                className="h-9 w-9 object-contain"
              />
            </span>
            <div>
              <p className="text-sm leading-snug font-bold text-white sm:text-base">
                SD My Dolphin Christian School
              </p>
              <p className="mt-0.5 text-xs text-sky-200">
                Terakreditasi B • Bandar Lampung
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-xs leading-relaxed text-blue-100/85 sm:text-[13px]">
            Pendidikan jenjang PG, TK, dan SD berkarakter Kristiani, cerdas, dan
            ramah anak di Kota Bandar Lampung.
          </p>
        </div>

        {/* Kanan: Sekretariat & Kontak (Bersih Tanpa Kotak Border) */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-[0.14em] text-sky-200 uppercase">
            Sekretariat &amp; Lokasi
          </p>

          <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 text-xs text-blue-50/90 sm:grid-cols-2 sm:text-[13px]">
            <div className="flex items-start gap-2.5 sm:col-span-2">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-200"
                strokeWidth={1.8}
              />
              <span className="leading-relaxed">
                Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Panjang Selatan,
                Kec. Panjang, Kota Bandar Lampung
              </span>
            </div>

            <a
              href="tel:08127249733"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-sky-200" strokeWidth={1.8} />
              <span className="tabular-nums">0812-7249-733</span>
            </a>

            <a
              href="mailto:info@sdmydolphin.sch.id"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-sky-200" strokeWidth={1.8} />
              <span className="truncate">info@sdmydolphin.sch.id</span>
            </a>

            <div className="inline-flex items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-sky-200" strokeWidth={1.8} />
              <span>sdmydolphin.sch.id</span>
            </div>

            <div className="inline-flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-sky-200" strokeWidth={1.8} />
              <span className="tabular-nums">Senin–Jumat, 07.30–15.00 WIB</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#002875] py-4 pr-16 pl-4 text-left text-xs text-blue-100/75 sm:px-4 sm:py-3.5 sm:text-center">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          © 2026 SD My Dolphin Christian School. Hak Cipta Dilindungi.
        </div>
      </div>
    </footer>
  );
}
