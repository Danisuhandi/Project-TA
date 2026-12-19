import Link from "next/link";
import { GraduationCap, LogIn, LogOut, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";

interface StaffNavbarProps {
  userName?: string | null;
  userRole?: string | null;
}

export function StaffNavbar({ userName, userRole }: StaffNavbarProps) {
  const roleLabel =
    userRole === "ADMIN"
      ? "Tata Usaha"
      : userRole === "KEPALA_SEKOLAH"
        ? "Kepala Sekolah"
        : null;

  return (
    <header className="w-full border-b border-zinc-200/80 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <GraduationCap className="h-6 w-6 text-zinc-900" strokeWidth={1.75} />
          <div>
            <p className="text-sm font-semibold leading-tight text-zinc-950">
              SD My Dolphin Christian School
            </p>
            <p className="text-xs text-zinc-500">
              Sistem Penerimaan Murid Baru, Bandar Lampung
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
