import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { LoginBackground } from "@/components/ui/LoginBackground";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      <LoginBackground />

      {/* Kartu Login Utama */}
      <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl border-x border-b border-t-[5px] border-slate-200/80 border-t-blue-700 bg-white shadow-sm">
        <div className="px-8 py-9 sm:px-10 sm:py-10">
          {/* Header Kartu (Rata Tengah) */}
          <div className="text-center">
            <Image
              src="/images/P1.jpg"
              alt="Logo SD My Dolphin Christian School"
              width={96}
              height={96}
              unoptimized
              className="mx-auto h-24 w-24 object-contain"
            />

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-blue-700">
              Portal Login SPMB 2027
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Masukkan email dan kata sandi staf untuk mengakses sistem
              administrasi pendaftaran.
            </p>
          </div>

          {/* Form Input & Tautan Bawah */}
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
