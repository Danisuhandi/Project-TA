import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BiodataForm } from "@/components/forms/BiodataForm";

export default async function BiodataPage() {
  const session = await auth();

  let pendaftaran = null;
  try {
    if (session?.user?.id) {
      pendaftaran = await prisma.pendaftaran.findUnique({
        where: { userId: session.user.id },
      });
    }
  } catch {
    pendaftaran = null;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">
          Formulir Biodata Calon Siswa
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Isilah seluruh data identitas calon siswa dan orang tua dengan benar
          sesuai dokumen resmi.
        </p>
      </div>

      <BiodataForm initialData={pendaftaran} />
    </div>
  );
}
