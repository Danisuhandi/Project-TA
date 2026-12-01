import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminPendaftarPage() {
  let pendaftarList: Awaited<
    ReturnType<
      typeof prisma.registration.findMany<{ include: { berkas: true } }>
    >
  > = [];

  try {
    pendaftarList = await prisma.registration.findMany({
      include: { berkas: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    pendaftarList = [];
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Daftar Calon Siswa Baru
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Periksa kelengkapan biodata, pratinjau dokumen, dan status verifikasi
          calon siswa SD My Dolphin Christian School.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Kode Pendaftaran</TableHead>
              <TableHead>Nama Calon Siswa</TableHead>
              <TableHead>No. WhatsApp</TableHead>
              <TableHead>Berkas</TableHead>
              <TableHead>Tanggal Daftar</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendaftarList.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada data pendaftar.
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
                    {item.noWhatsappOrtu}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 tabular-nums">
                    {item.berkas.length} file
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 tabular-nums">
                    {new Date(item.createdAt).toLocaleDateString("id-ID")}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/admin/pendaftar/${item.id}`}>
                      <Button
                        size="sm"
                        className="bg-blue-900 text-white hover:bg-blue-800"
                      >
                        Periksa
                      </Button>
                    </Link>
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
