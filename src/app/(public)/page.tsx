import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar userName={session?.user?.name} userRole={session?.user?.role} />

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-900">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Tahap 1: Sistem Autentikasi Staf Internal</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Portal SPMB SD My Dolphin Christian School
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Saat ini pengembangan difokuskan pada sistem autentikasi staf
            internal sekolah (Tata Usaha dan Kepala Sekolah). Modul formulir
            pendaftaran orang tua akan diintegrasikan pada tahap berikutnya.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/login">
              <Button className="bg-blue-700 text-white hover:bg-blue-800">
                Masuk ke Portal Login Staf
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
