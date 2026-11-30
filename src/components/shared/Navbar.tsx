import Link from "next/link";
import { GraduationCap, LogOut, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";

interface NavbarProps {
  userName?: string | null;
  userRole?: string | null;
}

export function Navbar({ userName, userRole }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight text-blue-700">
              SD My Dolphin Christian School
            </p>
            <p className="text-xs text-slate-500">
              Smart Student Admission System
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          {userName ? (
            <>
              <div className="hidden items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-sm text-blue-700 sm:flex">
                <UserCircle2 className="h-4 w-4 text-blue-600" />
                <span className="font-medium">{userName}</span>
                {userRole ? (
                  <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                    {userRole === "ADMIN" ? "Panitia" : "Wali Murid"}
                  </span>
                ) : null}
              </div>
              <form action={logoutAction}>
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  className="border-sky-200 text-slate-700 hover:bg-sky-50 hover:text-blue-700"
                >
                  <LogOut className="mr-1.5 h-4 w-4" />
                  Keluar
                </Button>
              </form>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/#alur">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600 hover:bg-sky-50 hover:text-blue-700"
                >
                  Alur SPMB
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="sm"
                  className="bg-blue-600 text-white hover:bg-blue-700"
                >
                  Masuk / Daftar
                </Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
