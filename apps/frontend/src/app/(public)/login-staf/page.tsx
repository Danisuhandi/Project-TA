import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { MEDIA_ASSETS } from "@/lib/media-assets";

export const metadata: Metadata = {
  title: "Login Admin | SPMB SD My Dolphin Christian School",
  description:
    "Portal login internal Admin dan Superadmin SPMB SD My Dolphin Christian School.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginStafPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F5F7FB] p-4 sm:p-6">
      <div className="grid w-full max-w-[860px] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(0,54,150,0.2)] md:grid-cols-12">
        {/* Panel Kiri: Royal Blue Minimalis */}
        <div className="flex flex-col justify-between bg-[#003696] p-7 text-white sm:p-9 md:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                <Image
                  src={MEDIA_ASSETS.brand.logo}
                  alt="Logo SD My Dolphin Christian School"
                  width={36}
                  height={36}
                  unoptimized
                  priority
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm leading-tight font-bold text-white">
                  SD My Dolphin
                </p>
                <p className="mt-0.5 text-xs text-sky-200">Bandar Lampung</p>
              </div>
            </div>

            <div className="mt-8 md:mt-14">
              <p className="text-xs font-bold tracking-[0.14em] text-sky-200 uppercase">
                Portal Internal
              </p>
              <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-[28px]">
                Admin SPMB
              </h1>
              <p className="mt-2.5 text-xs leading-relaxed text-blue-100/85 sm:text-sm">
                Verifikasi berkas pendaftar dan kelola akses panitia dalam satu
                dasbor.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-sky-100 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Panel Kanan: Form Login Bersih */}
        <div className="flex flex-col justify-center bg-white p-7 sm:p-10 md:col-span-7">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
