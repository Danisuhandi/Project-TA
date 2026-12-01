import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BerkasVerificationRow } from "@/components/admin/BerkasVerificationRow";
import { VerifikasiCard } from "@/components/admin/VerifikasiCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

export default async function DetailPendaftarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let registration = null;
  try {
    registration = await prisma.registration.findUnique({
      where: { id },
      include: {
        berkas: { orderBy: { uploadedAt: "asc" } },
        notificationLogs: { orderBy: { createdAt: "desc" }, take: 8 },
      },
    });
  } catch {
    registration = null;
  }

  if (!registration) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admin/pendaftar">
          <Button
            variant="outline"
            size="sm"
            className="border-slate-200 bg-white text-blue-900 hover:bg-slate-50"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" strokeWidth={1.75} />
            Kembali ke Daftar
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {registration.registrationCode} • PIN:{" "}
                  {registration.accessPin}
                </p>
                <h1 className="mt-1 text-xl font-bold text-slate-900">
                  {registration.namaLengkap}
                </h1>
              </div>
              <StatusBadge status={registration.status} />
            </div>

            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">NIK Calon Siswa</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                  {registration.nik}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                <dd className="mt-0.5 font-medium text-slate-900 tabular-nums">
                  {registration.tempatLahir},{" "}
                  {new Date(registration.tanggalLahir).toLocaleDateString(
                    "id-ID"
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Jenis Kelamin & Agama</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.jenisKelamin === "LAKI_LAKI"
                    ? "Laki-laki"
                    : "Perempuan"}{" "}
                  • {registration.agama}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Asal TK / PAUD</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.asalTk ?? "-"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nama Ayah / Pekerjaan</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.namaAyah} ({registration.pekerjaanAyah ?? "-"})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nama Ibu / Pekerjaan</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.namaIbu} ({registration.pekerjaanIbu ?? "-"})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">WhatsApp Orang Tua</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                  {registration.noWhatsappOrtu}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tahun Ajaran</dt>
                <dd className="mt-0.5 font-medium text-slate-900 tabular-nums">
                  {registration.tahunAjaran}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Alamat Lengkap</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.alamat}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 border-b border-slate-200 pb-3 text-base font-semibold text-blue-900">
              Pratinjau & Verifikasi Dokumen
            </h2>
            {registration.berkas.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada berkas yang diunggah.
              </p>
            ) : (
              <div className="space-y-3">
                {registration.berkas.map((doc) => (
                  <BerkasVerificationRow key={doc.id} berkas={doc} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <VerifikasiCard
            registrationId={registration.id}
            currentStatus={registration.status}
            currentCatatan={registration.catatanAdmin}
          />

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-semibold text-blue-900">
              Riwayat Notifikasi WhatsApp
            </h3>
            {registration.notificationLogs.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada log notifikasi.</p>
            ) : (
              <div className="space-y-2.5">
                {registration.notificationLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 font-medium text-blue-900">
                      <span className="font-mono tabular-nums">
                        {log.noTujuan}
                      </span>
                      <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                        {log.statusKirim}
                      </span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-slate-600">
                      {log.pesan}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
                      {new Date(log.createdAt).toLocaleString("id-ID")}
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
