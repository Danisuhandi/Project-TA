import { redirect } from "next/navigation";
import { Eye, LogOut, UserCircle2 } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default async function KepalaSekolahPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900">
            <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
            Peran: Kepala Sekolah (KEPALA_SEKOLAH)
          </span>
          <h1 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
            Dasbor Kepala Sekolah SPMB (Halaman Uji Autentikasi)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Anda berhasil masuk sebagai Kepala SD My Dolphin Christian School
            dengan akses monitoring.
          </p>
        </div>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login-staf" });
          }}
        >
          <Button
            type="submit"
            variant="outline"
            className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-900"
          >
            <LogOut className="mr-2 h-4 w-4" strokeWidth={1.75} />
            Keluar
          </Button>
        </form>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">Nama Pengguna</p>
          <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-slate-900">
            <UserCircle2
              className="h-4 w-4 text-blue-700"
              strokeWidth={1.75}
            />
            <span>{session.user.name}</span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">Email Resmi</p>
          <p className="mt-1.5 text-sm font-medium text-slate-900">
            {session.user.email}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">Hak Akses</p>
          <p className="mt-1.5 text-sm font-semibold text-blue-900">
            Kepala Sekolah ({session.user.role})
          </p>
        </div>
      </div>
    </div>
  );
}
