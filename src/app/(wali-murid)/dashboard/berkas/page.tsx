import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UploadBerkasForm } from "@/components/forms/UploadBerkasForm";

export default async function BerkasPage() {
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
        <h1 className="text-xl font-bold text-slate-900">
          Upload Berkas Persyaratan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Unggah dokumen persyaratan pendaftaran SD My Dolphin Christian School
          dalam format gambar atau PDF.
        </p>
      </div>

      <UploadBerkasForm
        berkasList={pendaftaran?.berkas ?? []}
        hasPendaftaran={Boolean(pendaftaran)}
      />
    </div>
  );
}
