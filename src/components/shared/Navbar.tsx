import Link from "next/link";
import { GraduationCap, LogIn, LogOut, UserCircle2 } from "lucide-react";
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

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="bg-blue-900 px-4 py-2 text-xs text-blue-50 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span>SD My Dolphin Christian School — Bandar Lampung</span>
          <span className="hidden text-blue-100 sm:inline">
            Portal SPMB Resmi (.sch.id)
          </span>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900 text-white">
            <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-blue-900">
              SD My Dolphin Christian School
            </p>
            <p className="text-xs text-slate-500">
              Sistem Penerimaan Murid Baru (SPMB)
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {userName ? (
            <>
              <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 sm:flex">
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
              </div>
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
            <Link href="/login-staf">
              <Button
                size="sm"
                className="bg-blue-700 text-white hover:bg-blue-800"
              >
                <LogIn className="mr-1.5 h-4 w-4" strokeWidth={1.75} />
                Login Staf Sekolah
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
