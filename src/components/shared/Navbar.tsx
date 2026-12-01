import Link from "next/link";
import {
  Clock,
  GraduationCap,
  LogOut,
  MapPin,
  Shield,
  UserCheck,
  UserCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";

interface NavbarProps {
  userName?: string | null;
  userRole?: string | null;
}

export function Navbar({ userName, userRole }: NavbarProps) {
  const roleLabel =
    userRole === "ADMIN"
      ? "Tata Usaha"
      : userRole === "KEPALA_SEKOLAH"
        ? "Kepala Sekolah"
        : null;

  const portalHref =
    userRole === "KEPALA_SEKOLAH" ? "/kepala-sekolah" : "/admin";

  return (
    <header className="sticky top-0 z-40 w-full bg-white print:hidden">
      {/* Institutional Top Bar */}
      <div className="bg-blue-900 text-xs text-blue-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span>
              SD My Dolphin Christian School — Bandar Lampung
            </span>
          </div>
          <div className="flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span>Layanan Tata Usaha: Senin–Jumat, 07.30–14.30 WIB</span>
          </div>
        </div>
      </div>

      {/* Main White Navbar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-900 bg-blue-900 text-white">
              <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight tracking-tight text-blue-900 sm:text-base">
                SD My Dolphin Christian School
              </p>
              <p className="text-xs text-slate-500">
                Sistem Penerimaan Murid Baru (SPMB)
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-2">
            {userName ? (
              <>
                <Link
                  href={portalHref}
                  className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 transition hover:border-blue-300 hover:text-blue-900 sm:flex"
                >
                  <UserCircle2
                    className="h-4 w-4 text-blue-700"
                    strokeWidth={1.75}
                  />
                  <span className="font-medium">{userName}</span>
                  {roleLabel ? (
                    <span className="rounded bg-blue-900 px-2 py-0.5 text-[11px] font-medium text-white">
                      {roleLabel}
                    </span>
                  ) : null}
                </Link>
                <form action={logoutAction}>
                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-900"
                  >
                    <LogOut className="mr-1.5 h-4 w-4" strokeWidth={1.75} />
                    Keluar
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login?portal=tu">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-900"
                  >
                    <Shield className="mr-1.5 h-4 w-4 text-blue-700" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Login </span>Tata Usaha
                  </Button>
                </Link>
                <Link href="/login?portal=kepsek">
                  <Button
                    size="sm"
                    className="bg-blue-900 text-white hover:bg-blue-800"
                  >
                    <UserCheck className="mr-1.5 h-4 w-4" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Login </span>Kepala Sekolah
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
