"use server";

import { revalidatePath } from "next/cache";
import type { StatusBerkas } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { verifikasiSchema } from "@/lib/validators";
import { sendWhatsAppNotification } from "@/lib/notification";
import type { ActionResult } from "@/types";

export async function verifikasiPendaftaranAction(
  rawData: unknown
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { success: false, message: "Akses ditolak. Khusus panitia/admin." };
  }

  const parsed = verifikasiSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Input verifikasi tidak valid",
    };
  }

  const { pendaftaranId, status, catatanAdmin } = parsed.data;

  const updated = await prisma.pendaftaran.update({
    where: { id: pendaftaranId },
    data: {
      status,
      catatanAdmin: catatanAdmin ?? null,
    },
  });

  const statusTextMap: Record<typeof status, string> = {
    MENUNGGU_VERIFIKASI: "Menunggu Verifikasi",
    PERLU_PERBAIKAN: "Perlu Perbaikan",
    DITERIMA: "DITERIMA",
    DITOLAK: "BELUM DITERIMA",
  };

  const pesan = [
    `Informasi SPMB SD My Dolphin Christian School`,
    `No. Pendaftaran: *${updated.noPendaftaran}*`,
    `Nama Calon Siswa: *${updated.namaLengkap}*`,
    `Status Terkini: *${statusTextMap[status]}*`,
    catatanAdmin ? `Catatan Panitia: ${catatanAdmin}` : "",
    `Silakan cek dashboard wali murid untuk informasi selengkapnya.`,
  ]
    .filter(Boolean)
    .join("\n");

  const waResult = await sendWhatsAppNotification({
    target: updated.noWhatsappOrtu,
    message: pesan,
  });

  await prisma.notifikasiLog.create({
    data: {
      pendaftaranId: updated.id,
      noTujuan: updated.noWhatsappOrtu,
      pesan,
      statusKirim: waResult.status,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/pendaftar");
  revalidatePath(`/admin/pendaftar/${pendaftaranId}`);

  return {
    success: true,
    message: `Status pendaftar berhasil diperbarui menjadi ${statusTextMap[status]}.`,
  };
}

export async function verifikasiBerkasItemAction(input: {
  berkasId: string;
  status: StatusBerkas;
  catatan?: string;
}): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { success: false, message: "Akses ditolak." };
  }

  const berkas = await prisma.berkas.update({
    where: { id: input.berkasId },
    data: {
      status: input.status,
      catatan: input.catatan ?? null,
    },
  });

  revalidatePath(`/admin/pendaftar/${berkas.pendaftaranId}`);

  return {
    success: true,
    message: "Status berkas berhasil diperbarui.",
  };
}
