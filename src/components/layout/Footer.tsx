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
  { label: "Pendaftaran Wali Murid", href: "#daftar-spmb" },
  { label: "Cek Status Berkas", href: "#cek-status" },
  { label: "Login Staf Tata Usaha", href: "/login" },
  { label: "Login Kepala Sekolah", href: "/login" },
] as const;

const SERVICE_LINKS = [
  { label: "Profil Sekolah", href: "#profil" },
  { label: "Dewan Guru & Staf", href: "#guru-staf" },
  { label: "Galeri Video", href: "#galeri-video" },
  { label: "Warta & Pengumuman", href: "#warta-pengumuman" },
] as const;

const FOOTER_BUBBLES = [
  { size: "h-2.5 w-2.5", left: "left-[12%]", duration: "9s", delay: "-1s" },
  { size: "h-4 w-4", left: "left-[26%]", duration: "12s", delay: "-5s" },
  { size: "h-3 w-3", left: "left-[44%]", duration: "10s", delay: "-3s" },
  { size: "h-3.5 w-3.5", left: "left-[61%]", duration: "11s", delay: "-7s" },
  { size: "h-2 w-2", left: "left-[76%]", duration: "8.5s", delay: "-2s" },
  { size: "h-4 w-4", left: "left-[88%]", duration: "12.5s", delay: "-6s" },
] as const;

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#16265C] via-[#121F4B] to-[#0E183C] text-white">
      {/* Ornamen Dekoratif Latar Bergerak */}
      <div
        aria-hidden="true"
        className="animate-footer-float-left pointer-events-none absolute top-10 -left-16 h-56 w-56 rotate-12 rounded-3xl border border-white/[0.04] bg-white/[0.03]"
      />
      <div
        aria-hidden="true"
        className="animate-footer-float-right pointer-events-none absolute -right-12 bottom-12 h-64 w-64 -rotate-12 rounded-3xl border border-white/[0.04] bg-white/[0.03]"
      />

      {/* Partikel Gelembung Halus Naik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {FOOTER_BUBBLES.map((bubble, idx) => (
          <span
            key={idx}
            style={{
              animationDuration: bubble.duration,
              animationDelay: bubble.delay,
            }}
            className={`animate-footer-bubble absolute bottom-12 rounded-full border border-white/15 bg-white/10 ${bubble.size} ${bubble.left}`}
          />
        ))}
      </div>

      {/* Gelombang SVG Halus Mendatar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
          className="animate-footer-wave h-16 w-[200%] sm:h-20"
        >
          <path
            d="M0,60 C200,20 400,20 600,60 C800,100 1000,100 1200,60 C1400,20 1600,20 1800,60 C2000,100 2200,100 2400,60 L2400,120 L0,120 Z"
            className="fill-white/[0.04]"
          />
        </svg>
      </div>

      {/* Grid Konten Utama */}
      <div className="relative z-10 mx-auto grid max-w-[1140px] grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Kolom 1 — Identitas & Akreditasi Sekolah */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
              <Image
                src="/images/P1.jpg"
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

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100">
              <ShieldCheck
                className="h-3.5 w-3.5 text-blue-300"
                strokeWidth={1.75}
              />
              <span>Terakreditasi A</span>
            </span>
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-blue-100 tabular-nums">
              SPMB TA 2027/2028
            </span>
          </div>
        </div>

        {/* Kolom 2 — Portal Masuk Pengguna */}
        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            PORTAL MASUK PENGGUNA
          </h3>
          <ul className="space-y-2.5 text-xs text-blue-100/80 sm:text-[13px]">
            {PORTAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/70"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3 — Tautan Layanan */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            TAUTAN LAYANAN
          </h3>
          <ul className="space-y-2.5 text-xs text-blue-100/80 sm:text-[13px]">
            {SERVICE_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-blue-300/70"
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 4 — Sekretariat & Lokasi */}
        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
            SEKRETARIAT &amp; LOKASI
          </h3>
          <ul className="space-y-3 text-xs text-blue-100/80 sm:text-[13px]">
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                strokeWidth={1.75}
              />
              <span>Kota Bandar Lampung, Provinsi Lampung</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                strokeWidth={1.75}
              />
              <span>Sekretariat Panitia SPMB</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                strokeWidth={1.75}
              />
              <span>info@sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Globe
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                strokeWidth={1.75}
              />
              <span>sdmydolphin.sch.id</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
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
      <div className="relative z-10 border-t border-white/10 bg-[#0A1128] px-4 py-4 text-center text-xs text-blue-200/70">
        © 2026 SD My Dolphin Christian School. Hak Cipta Dilindungi
        Undang-Undang.
      </div>
    </footer>
  );
}
