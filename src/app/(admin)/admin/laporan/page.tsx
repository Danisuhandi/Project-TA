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
  let pendaftarList: Awaited<ReturnType<typeof prisma.pendaftaran.findMany>> =
    [];

  try {
    pendaftarList = await prisma.pendaftaran.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    pendaftarList = [];
  }

  const exportRows: ExportPendaftarRow[] = pendaftarList.map((item) => ({
    "No. Pendaftaran": item.noPendaftaran,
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
    "Status Pendaftaran": item.status,
    "Catatan Admin": item.catatanAdmin ?? "-",
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Laporan & Export Data Pendaftar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Unduh rekapitulasi seluruh calon siswa baru dalam format Excel
            (.xlsx).
          </p>
        </div>
        <ExportButton rows={exportRows} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xs">
        <Table>
          <TableHeader className="bg-sky-50/70">
            <TableRow>
              <TableHead>No. Pendaftaran</TableHead>
              <TableHead>Nama Lengkap</TableHead>
              <TableHead>NIK</TableHead>
              <TableHead>Orang Tua</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendaftarList.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada data laporan untuk ditampilkan.
                </TableCell>
              </TableRow>
            ) : (
              pendaftarList.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-blue-700">
                    {item.noPendaftaran}
                  </TableCell>
                  <TableCell>{item.namaLengkap}</TableCell>
                  <TableCell>{item.nik}</TableCell>
                  <TableCell>
                    {item.namaAyah} / {item.namaIbu}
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
