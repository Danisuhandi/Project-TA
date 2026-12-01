import { prisma } from "@/lib/prisma";
import type { ExportPendaftarRow } from "@/lib/export";
import { ExportButton } from "@/components/admin/ExportButton";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminLaporanPage() {
  let pendaftarList: Awaited<ReturnType<typeof prisma.registration.findMany>> =
    [];

  try {
    pendaftarList = await prisma.registration.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    pendaftarList = [];
  }

  const exportRows: ExportPendaftarRow[] = pendaftarList.map((item) => ({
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Laporan & Ekspor Data Pendaftar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Unduh rekapitulasi seluruh calon siswa baru dalam format Excel
            (.xlsx).
          </p>
        </div>
        <ExportButton rows={exportRows} />
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Kode Pendaftaran</TableHead>
              <TableHead>Nama Lengkap</TableHead>
              <TableHead>NIK</TableHead>
              <TableHead>Orang Tua</TableHead>
              <TableHead>No. WhatsApp</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendaftarList.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada data laporan untuk ditampilkan.
                </TableCell>
              </TableRow>
            ) : (
              pendaftarList.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono font-semibold text-blue-900 tabular-nums">
                    {item.registrationCode}
                  </TableCell>
                  <TableCell className="font-medium text-slate-900">
                    {item.namaLengkap}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-slate-600 tabular-nums">
                    {item.nik}
                  </TableCell>
                  <TableCell className="text-sm text-slate-700">
                    {item.namaAyah} / {item.namaIbu}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-slate-600 tabular-nums">
                    {item.noWhatsappOrtu}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
