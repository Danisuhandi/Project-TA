import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

const PORTAL_LINKS = [
  {
    id: "portal-alur-syarat",
    label: "Alur & Syarat SPMB",
    href: "/spmb?tab=alur-syarat",
  },
  {
    id: "portal-daftar",
    label: "Pendaftaran Wali Murid",
    href: "/spmb?tab=daftar",
  },
  {
    id: "portal-cek-status",
    label: "Cek Status Berkas",
    href: "/spmb?tab=cek-status",
  },
] as const;

const SERVICE_LINKS = [
  { id: "service-profil", label: "Profil Sekolah", href: "/profil" },
  { id: "service-akademik", label: "Akademik & Kurikulum", href: "/akademik" },
  {
    id: "service-kesiswaan",
    label: "Kesiswaan & Ekstrakurikuler",
    href: "/kesiswaan",
  },
  { id: "service-guru-staf", label: "Dewan Guru & Staf", href: "/#guru-staf" },
  { id: "service-galeri-video", label: "Galeri Video", href: "/#galeri-video" },
  {
    id: "service-warta",
    label: "Warta & Pengumuman",
    href: "/#warta-pengumuman",
  },
] as const;

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#16265C] via-[#121F4B] to-[#0E183C] text-white">
      {/* Lapisan Visual Latar Belakang Statis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Garis Kilau Tepi Atas Footer */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent" />

        {/* Pendar Cahaya Statis */}
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />

        {/* Bingkai Geometri Pelengkap (Sisi Kiri Tengah) */}
        <div className="pointer-events-none select-none absolute top-1/2 -left-10 z-0 h-36 w-36 -translate-y-1/2 rotate-12 rounded-[26px] border border-white/[0.05] bg-white/[0.025] sm:h-44 sm:w-44" />

        {/* Bingkai Watermark Logo My Dolphin (Sisi Kanan Tengah) */}
        <div className="pointer-events-none select-none absolute top-[44%] right-6 z-0 flex h-40 w-40 -translate-y-1/2 -rotate-12 items-center justify-center rounded-[28px] border border-white/[0.07] bg-white/[0.035] sm:right-10 sm:h-48 sm:w-48 lg:right-12">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-2.5 sm:h-28 sm:w-28">
            <Image
              src="/images/P1RB.png"
              alt=""
              width={112}
              height={112}
              unoptimized
              className="h-full w-full object-contain opacity-25 grayscale contrast-125"
            />
          </div>
        </div>
      </div>

      {/* Grid Konten Utama */}
      <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 sm:py-10 lg:grid-cols-[1.35fr_0.95fr_0.9fr_1.35fr] lg:gap-8 lg:px-8">
        {/* Kolom 1 — Identitas & Akreditasi Sekolah */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
              <Image
                src="/images/P1RB.png"
                alt="Logo SD My Dolphin Christian School"
                width={36}
                height={36}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm leading-snug font-bold text-white sm:text-base">
                SD My Dolphin Christian School
              </p>
              <p className="mt-0.5 text-xs text-blue-200/75">
                Kota Bandar Lampung
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-blue-100/80 sm:text-[13px]">
            Mewujudkan generasi unggul, berkarakter Kristiani, cerdas, dan
            menguasai teknologi melalui pendidikan dasar berkualitas di Kota
            Bandar Lampung.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100">
              <ShieldCheck
                className="h-3.5 w-3.5 text-blue-300"
                strokeWidth={1.75}
              />
              <span>Terakreditasi B</span>
            </span>
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100 tabular-nums">
              SPMB TA 2027/2028
            </span>
          </div>
        </div>

        {/* Kolom 2 — Layanan SPMB Online */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            LAYANAN SPMB ONLINE
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            {PORTAL_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-blue-100/80 transition-colors hover:text-white sm:justify-start sm:text-[13px]"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/80"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3 — Tautan Layanan */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            TAUTAN LAYANAN
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            {SERVICE_LINKS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-blue-100/80 transition-colors hover:text-white sm:justify-start sm:text-[13px]"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/80"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4 — Sekretariat & Lokasi */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            SEKRETARIAT &amp; LOKASI
          </h3>
          <ul className="flex flex-col items-center space-y-2.5 sm:items-start">
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <MapPin
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>
                Jl. Selat Malaka 3 Gg. Selat Sunda IV No. 9, Panjang Selatan,
                Kec. Panjang, Kota Bandar Lampung, Lampung
              </span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Phone
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">0812-7249-733</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Mail
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>info@sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Globe
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span>sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 text-xs text-blue-100/80 sm:items-start sm:justify-start sm:text-[13px]">
              <Clock
                className="h-4 w-4 shrink-0 text-blue-300 sm:mt-0.5"
                strokeWidth={1.75}
              />
              <span className="tabular-nums">
                Pelayanan: Senin - Jumat (07.30 - 15.00 WIB)
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bar Hak Cipta Paling Bawah */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A1128] py-3 text-center text-xs text-blue-200/75">
        <div className="mx-auto flex max-w-[1380px] items-center justify-center px-4 sm:px-6 lg:px-8">
          © 2026 SD My Dolphin Christian School. Hak Cipta Dilindungi
          Undang-Undang.
        </div>
      </div>
    </footer>
  );
}
