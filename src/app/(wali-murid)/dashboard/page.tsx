import Link from "next/link";
import { ClipboardCheck, FileText, Send } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { submitPendaftaranAction } from "@/actions/pendaftaran";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

export default async function WaliDashboardPage() {
  const session = await auth();

  let pendaftaran = null;
  try {
    if (session?.user?.id) {
      pendaftaran = await prisma.pendaftaran.findUnique({
        where: { userId: session.user.id },
        include: { berkas: true },
      });
    }
  } catch {
    pendaftaran = null;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Dashboard Pendaftaran Calon Siswa
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Selamat datang, {session?.user?.name}. Pantau progres pendaftaran
              putra/putri Anda di sini.
            </p>
          </div>
          {pendaftaran ? <StatusBadge status={pendaftaran.status} /> : null}
        </div>
      </div>

      {pendaftaran?.catatanAdmin ? (
        <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-semibold uppercase text-blue-600">
            Catatan Panitia SPMB
          </p>
          <p className="mt-1 text-sm text-slate-700">
            {pendaftaran.catatanAdmin}
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Nomor Pendaftaran</p>
          <p className="mt-1 text-lg font-bold text-blue-700">
            {pendaftaran?.noPendaftaran ?? "Belum Terdaftar"}
          </p>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Nama Calon Siswa</p>
          <p className="mt-1 text-lg font-bold text-slate-900">
            {pendaftaran?.namaLengkap ?? "-"}
          </p>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Berkas Terunggah</p>
          <p className="mt-1 text-lg font-bold text-blue-700">
            {pendaftaran?.berkas.length ?? 0} Dokumen
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-blue-600">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                1. Biodata Calon Siswa
              </h2>
              <p className="text-xs text-slate-500">
                {pendaftaran
                  ? "Biodata sudah tersimpan, perbarui jika diperlukan."
                  : "Lengkapi data diri siswa & orang tua."}
              </p>
            </div>
          </div>
          <Link href="/dashboard/biodata" className="mt-4 inline-block">
            <Button
              variant="outline"
              size="sm"
              className="border-sky-200 text-blue-700 hover:bg-sky-50"
            >
              Buka Formulir Biodata
            </Button>
          </Link>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-blue-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                2. Berkas Persyaratan
              </h2>
              <p className="text-xs text-slate-500">
                Unggah Akta, KK, Pas Foto, dan KTP Orang Tua.
              </p>
            </div>
          </div>
          <Link href="/dashboard/berkas" className="mt-4 inline-block">
            <Button
              variant="outline"
              size="sm"
              className="border-sky-200 text-blue-700 hover:bg-sky-50"
            >
              Kelola Berkas
            </Button>
          </Link>
        </div>
      </div>

      {pendaftaran &&
      (pendaftaran.status === "DRAFT" ||
        pendaftaran.status === "PERLU_PERBAIKAN") ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-white p-6 shadow-xs">
          <div>
            <h3 className="font-semibold text-blue-700">
              Siap Mengajukan Pendaftaran?
            </h3>
            <p className="text-sm text-slate-600">
              Pastikan biodata dan seluruh berkas telah lengkap sebelum dikirim
              untuk diverifikasi panitia.
            </p>
          </div>
          <form
            action={async () => {
              "use server";
              await submitPendaftaranAction();
            }}
          >
            <Button
              type="submit"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              <Send className="mr-2 h-4 w-4" />
              Ajukan Verifikasi
            </Button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
