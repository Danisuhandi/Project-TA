import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, KeyRound } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { LoginBackground } from "@/components/ui/LoginBackground";
import { MEDIA_ASSETS } from "@/lib/media-assets";

export const metadata: Metadata = {
  title: "Login Staf | SD My Dolphin Christian School",
  description:
    "Portal login internal staf Tata Usaha dan Kepala Sekolah SD Swasta My Dolphin Christian School.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginStafPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6">
      <LoginBackground />

      {/* Kartu Utama Dua Kolom */}
      <div className="relative z-10 grid w-full max-w-[900px] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/25 md:grid-cols-12">
        {/* Panel Kiri — Identitas Sekolah */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1B3180] via-[#162768] to-[#0F1B4C] p-8 text-white sm:p-9 md:col-span-5">
          {/* Motif Garis Geometris Tipis */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="school-geo-lines"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.75"
                />
                <path
                  d="M 0 48 L 48 0"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#school-geo-lines)" />
          </svg>

          {/* Header & Konten Tengah */}
          <div className="relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src={MEDIA_ASSETS.brand.logo}
                  alt="Logo SD My Dolphin Christian School"
                  width={40}
                  height={40}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-bold leading-snug tracking-wide text-white uppercase">
                  SD MY DOLPHIN CHRISTIAN SCHOOL
                </p>
                <p className="mt-0.5 text-xs text-blue-200">Terakreditasi B</p>
              </div>
            </div>

            <div className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-medium text-blue-100">
              <KeyRound className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Staff Sekolah</span>
            </div>

            <h1 className="mt-3.5 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Login Staff
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-blue-100/85 sm:text-sm">
              Layanan administrasi dan penerimaan murid baru (SPMB) SD My
              Dolphin Christian School.
            </p>

            <div className="mt-7 text-xs leading-relaxed text-blue-200/75">
              <p>
                Jl. Selat Malaka III Gg. Selat Sunda 4 No. 9, Panjang Selatan,
                Kec. Panjang, Kota Bandar Lampung, Lampung.
              </p>
            </div>
          </div>

          {/* Tautan Bawah Panel Kiri */}
          <Link
            href="/"
            className="relative z-10 mt-8 inline-flex w-fit items-center gap-1.5 pt-4 text-xs font-semibold text-white transition-colors hover:text-blue-200"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Panel Kanan — Form Login */}
        <div className="flex flex-col justify-center bg-white p-8 sm:p-12 md:col-span-7">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
