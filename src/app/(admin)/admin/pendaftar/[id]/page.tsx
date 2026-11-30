import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { verifikasiBerkasItemAction } from "@/actions/verifikasi";
import { VerifikasiCard } from "@/components/admin/VerifikasiCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

export default async function DetailPendaftarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let pendaftaran = null;
  try {
    pendaftaran = await prisma.pendaftaran.findUnique({
      where: { id },
      include: {
        berkas: true,
        notifikasiLog: { orderBy: { createdAt: "desc" }, take: 5 },
      },
    });
  } catch {
    pendaftaran = null;
  }

  if (!pendaftaran) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admin/pendaftar">
          <Button
            variant="outline"
            size="sm"
            className="border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Kembali ke Daftar
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-blue-600">
                  {pendaftaran.noPendaftaran}
                </p>
                <h1 className="text-xl font-bold text-slate-900">
                  {pendaftaran.namaLengkap}
                </h1>
              </div>
              <StatusBadge status={pendaftaran.status} />
            </div>

            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">NIK</dt>
                <dd className="font-medium text-slate-900">{pendaftaran.nik}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Tempat, Tanggal Lahir</dt>
                <dd className="font-medium text-slate-900">
                  {pendaftaran.tempatLahir},{" "}
                  {new Date(pendaftaran.tanggalLahir).toLocaleDateString("id-ID")}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Nama Ayah / Ibu</dt>
                <dd className="font-medium text-slate-900">
                  {pendaftaran.namaAyah} / {pendaftaran.namaIbu}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">WhatsApp Orang Tua</dt>
                <dd className="font-medium text-slate-900">
                  {pendaftaran.noWhatsappOrtu}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-slate-500">Alamat</dt>
                <dd className="font-medium text-slate-900">
                  {pendaftaran.alamat}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
            <h2 className="mb-4 text-base font-semibold text-blue-700">
              Dokumen Persyaratan
            </h2>
            {pendaftaran.berkas.length === 0 ? (
              <p className="text-sm text-slate-500">
                Calon siswa belum mengunggah berkas apa pun.
              </p>
            ) : (
              <div className="space-y-3">
                {pendaftaran.berkas.map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50/40 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {b.jenisBerkas.replaceAll("_", " ")}
                      </p>
                      <a
                        href={b.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {b.fileName}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <StatusBadge status={b.status} />
                      <form
                        action={async () => {
                          "use server";
                          await verifikasiBerkasItemAction({
                            berkasId: b.id,
                            status: "VALID",
                          });
                        }}
                      >
                        <Button
                          type="submit"
                          size="sm"
                          variant="outline"
                          className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          Valid
                        </Button>
                      </form>
                      <form
                        action={async () => {
                          "use server";
                          await verifikasiBerkasItemAction({
                            berkasId: b.id,
                            status: "TIDAK_VALID",
                            catatan: "Dokumen kurang jelas / tidak sesuai",
                          });
                        }}
                      >
                        <Button
                          type="submit"
                          size="sm"
                          variant="outline"
                          className="border-rose-200 text-rose-700 hover:bg-rose-50"
                        >
                          Tolak
                        </Button>
                      </form>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <VerifikasiCard
            pendaftaranId={pendaftaran.id}
            currentStatus={pendaftaran.status}
            currentCatatan={pendaftaran.catatanAdmin}
          />

          <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Riwayat Notifikasi WhatsApp
            </h3>
            {pendaftaran.notifikasiLog.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada log notifikasi.</p>
            ) : (
              <div className="space-y-2.5">
                {pendaftaran.notifikasiLog.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-lg border border-sky-100 bg-sky-50/50 p-3 text-xs"
                  >
                    <div className="flex justify-between font-medium text-blue-700">
                      <span>{log.noTujuan}</span>
                      <span>{log.statusKirim}</span>
                    </div>
                    <p className="mt-1 line-clamp-3 text-slate-600">
                      {log.pesan}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
