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
      typeof prisma.pendaftaran.findMany<{ include: { berkas: true } }>
    >
  > = [];

  try {
    pendaftarList = await prisma.pendaftaran.findMany({
      include: { berkas: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    pendaftarList = [];
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">
          Daftar Calon Siswa Baru
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola dan verifikasi berkas pendaftaran siswa SD My Dolphin Christian
          School.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xs">
        <Table>
          <TableHeader className="bg-sky-50/70">
            <TableRow>
              <TableHead>No. Pendaftaran</TableHead>
              <TableHead>Nama Calon Siswa</TableHead>
              <TableHead>No. WhatsApp</TableHead>
              <TableHead>Berkas</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendaftarList.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada data pendaftar.
                </TableCell>
              </TableRow>
            ) : (
              pendaftarList.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-blue-700">
                    {item.noPendaftaran}
                  </TableCell>
                  <TableCell>{item.namaLengkap}</TableCell>
                  <TableCell>{item.noWhatsappOrtu}</TableCell>
                  <TableCell>{item.berkas.length} file</TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/admin/pendaftar/${item.id}`}>
                      <Button
                        size="sm"
                        className="bg-blue-600 text-white hover:bg-blue-700"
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
