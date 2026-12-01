import {
  BellRing,
  Bot,
  CheckCircle2,
  Clock,
  Eye,
  FileWarning,
  Users,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { ExportPendaftarRow } from "@/lib/export";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ExportButton } from "@/components/admin/ExportButton";
import { PrintReportButton } from "@/components/kepsek/PrintReportButton";
import { KepsekStudentDetailModal } from "@/components/kepsek/KepsekStudentDetailModal";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function KepalaSekolahDashboardPage() {
  let stats = {
    total: 0,
    menunggu: 0,
    perluRevisi: 0,
    diterima: 0,
  };
  let registrations: Awaited<
    ReturnType<
      typeof prisma.registration.findMany<{ include: { berkas: true } }>
    >
  > = [];
  let notificationLogs: Awaited<
    ReturnType<
      typeof prisma.notificationLog.findMany<{
        include: {
          registration: {
            select: { registrationCode: true; namaLengkap: true };
          };
        };
      }>
    >
  > = [];
  let activeKnowledge: Awaited<
    ReturnType<typeof prisma.knowledgeBase.findMany>
  > = [];

  try {
    const [
      total,
      menunggu,
      perluRevisi,
      diterima,
      regList,
      logs,
      knowledgeList,
    ] = await Promise.all([
      prisma.registration.count(),
      prisma.registration.count({ where: { status: "MENUNGGU_VERIFIKASI" } }),
      prisma.registration.count({ where: { status: "PERLU_PERBAIKAN" } }),
      prisma.registration.count({ where: { status: "DITERIMA" } }),
      prisma.registration.findMany({
        include: { berkas: { orderBy: { uploadedAt: "asc" } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.notificationLog.findMany({
        include: {
          registration: {
            select: { registrationCode: true, namaLengkap: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 25,
      }),
      prisma.knowledgeBase.findMany({
        where: { isActive: true },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    stats = { total, menunggu, perluRevisi, diterima };
    registrations = regList;
    notificationLogs = logs;
    activeKnowledge = knowledgeList;
  } catch {
    // Fallback jika database belum terkoneksi
  }

  const exportRows: ExportPendaftarRow[] = registrations.map((item) => ({
    "Kode Pendaftaran": item.registrationCode,
    "Nama Lengkap": item.namaLengkap,
    NIK: item.nik,
    "Tempat, Tanggal Lahir": `${item.tempatLahir}, ${new Date(
      item.tanggalLahir
    ).toLocaleDateString("id-ID")}`,
    "Jenis Kelamin":
      item.jenisKelamin === "LAKI_LAKI" ? "Laki-laki" : "Perempuan",
    "Nama Ayah": item.namaAyah,
    "Nama Ibu": item.namaIbu,
    "No. WhatsApp": item.noWhatsappOrtu,
    "Asal TK": item.asalTk ?? "-",
    "Tahun Ajaran": item.tahunAjaran,
    "Status Pendaftaran": item.status,
    "Catatan Tata Usaha": item.catatanAdmin ?? "-",
  }));

  const cards = [
    {
      label: "Total Pendaftar",
      value: stats.total,
      icon: Users,
      accent: "border-slate-200 bg-slate-50 text-blue-900",
    },
    {
      label: "Menunggu Verifikasi",
      value: stats.menunggu,
      icon: Clock,
      accent: "border-blue-200 bg-blue-50 text-blue-700",
    },
    {
      label: "Perlu Revisi",
      value: stats.perluRevisi,
      icon: FileWarning,
      accent: "border-amber-200 bg-amber-50 text-amber-700",
    },
    {
      label: "Siswa Diterima",
      value: stats.diterima,
      icon: CheckCircle2,
      accent: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Eksekutif Read-Only */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900">
            <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Monitoring Eksekutif (Read-Only)</span>
          </div>
          <h1 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Dasbor Kepala Sekolah — Rekapitulasi SPMB
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pemantauan terpusat seluruh data calon siswa, hasil verifikasi Tata
            Usaha, riwayat notifikasi WhatsApp, dan informasi aktif Chatbot AI.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <PrintReportButton />
          <ExportButton rows={exportRows} />
        </div>
      </div>

      {/* Ringkasan Statistik */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-md border ${card.accent}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
                {card.value}
              </p>
            </div>
          );
        })}
      </section>

      {/* Daftar Lengkap Calon Siswa */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-blue-900">
              Daftar Lengkap Calon Siswa & Status Verifikasi
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Klik Detail & Berkas untuk melihat biodata lengkap dan pratinjau
              dokumen yang diunggah orang tua.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Total: {registrations.length} pendaftar
          </span>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Kode Pendaftaran</TableHead>
              <TableHead>Nama Calon Siswa</TableHead>
              <TableHead>Orang Tua & WhatsApp</TableHead>
              <TableHead>Progres Berkas</TableHead>
              <TableHead>Tanggal Daftar</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right print:hidden">
                Pratinjau
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada data calon siswa terdaftar.
                </TableCell>
              </TableRow>
            ) : (
              registrations.map((item) => {
                const validCount = item.berkas.filter(
                  (b) => b.status === "VALID"
                ).length;
                const revisiCount = item.berkas.filter(
                  (b) => b.status === "REVISI"
                ).length;

                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono font-semibold text-blue-900 tabular-nums">
                      {item.registrationCode}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-slate-900">
                        {item.namaLengkap}
                      </p>
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        NIK: {item.nik}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-slate-700">
                        {item.namaAyah} / {item.namaIbu}
                      </p>
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        {item.noWhatsappOrtu}
                      </p>
                    </TableCell>
                    <TableCell className="text-xs tabular-nums">
                      <span className="font-medium text-emerald-700">
                        {validCount}/{item.berkas.length} Valid
                      </span>
                      {revisiCount > 0 ? (
                        <span className="ml-2 text-amber-700">
                          • {revisiCount} Revisi
                        </span>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 tabular-nums">
                      {new Date(item.createdAt).toLocaleDateString("id-ID")}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell className="text-right print:hidden">
                      <KepsekStudentDetailModal registration={item} />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </section>

      {/* Log Notifikasi WhatsApp & Knowledge Base Chatbot AI */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Riwayat Log Notifikasi WhatsApp */}
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <BellRing className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
              <h2 className="text-base font-semibold text-blue-900">
                Riwayat Log Notifikasi WhatsApp
              </h2>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {notificationLogs.length} log terbaru
            </span>
          </div>

          {notificationLogs.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Belum ada notifikasi WhatsApp yang tercatat.
            </p>
          ) : (
            <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
              {notificationLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-blue-900 tabular-nums">
                        {log.noTujuan}
                      </span>
                      {log.registration ? (
                        <span className="text-slate-600 tabular-nums">
                          ({log.registration.registrationCode} —{" "}
                          {log.registration.namaLengkap})
                        </span>
                      ) : null}
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        log.statusKirim === "SENT"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-700"
                      }
                    >
                      {log.statusKirim}
                    </Badge>
                  </div>
                  <p className="mt-2 whitespace-pre-line leading-relaxed text-slate-600">
                    {log.pesan}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
                    {new Date(log.createdAt).toLocaleString("id-ID")} •{" "}
                    {log.provider}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Daftar Informasi Aktif Chatbot AI */}
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
              <h2 className="text-base font-semibold text-blue-900">
                Informasi Aktif Chatbot AI
              </h2>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {activeKnowledge.length} entri aktif
            </span>
          </div>

          {activeKnowledge.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Belum ada informasi aktif pada basis pengetahuan Chatbot AI.
            </p>
          ) : (
            <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
              {activeKnowledge.map((item) => (
                <div
                  key={item.id}
                  className="rounded-md border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className="border-blue-200 bg-blue-50 text-blue-900"
                    >
                      {item.kategori}
                    </Badge>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      Diperbarui:{" "}
                      {new Date(item.updatedAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900">
                    {item.judul}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.konten}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
