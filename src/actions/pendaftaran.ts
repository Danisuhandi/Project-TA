"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { biodataSchema } from "@/lib/validators";
import { sendWhatsAppNotification } from "@/lib/notification";
import type { ActionResult } from "@/types";

function generateNoPendaftaran(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `SPMB-${year}-${random}`;
}

export async function upsertBiodataAction(
  rawData: unknown
): Promise<ActionResult<{ id: string; noPendaftaran: string }>> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Sesi berakhir. Silakan login kembali." };
  }

  const parsed = biodataSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data biodata belum valid",
    };
  }

  const data = parsed.data;
  const existing = await prisma.pendaftaran.findUnique({
    where: { userId: session.user.id },
  });

  const pendaftaran = existing
    ? await prisma.pendaftaran.update({
        where: { id: existing.id },
        data: {
          namaLengkap: data.namaLengkap,
          namaPanggilan: data.namaPanggilan ?? null,
          nik: data.nik,
          tempatLahir: data.tempatLahir,
          tanggalLahir: new Date(data.tanggalLahir),
          jenisKelamin: data.jenisKelamin,
          agama: data.agama,
          anakKe: data.anakKe ?? null,
          alamat: data.alamat,
          namaAyah: data.namaAyah,
          pekerjaanAyah: data.pekerjaanAyah ?? null,
          namaIbu: data.namaIbu,
          pekerjaanIbu: data.pekerjaanIbu ?? null,
          noWhatsappOrtu: data.noWhatsappOrtu,
          asalTk: data.asalTk ?? null,
        },
      })
    : await prisma.pendaftaran.create({
        data: {
          noPendaftaran: generateNoPendaftaran(),
          userId: session.user.id,
          namaLengkap: data.namaLengkap,
          namaPanggilan: data.namaPanggilan ?? null,
          nik: data.nik,
          tempatLahir: data.tempatLahir,
          tanggalLahir: new Date(data.tanggalLahir),
          jenisKelamin: data.jenisKelamin,
          agama: data.agama,
          anakKe: data.anakKe ?? null,
          alamat: data.alamat,
          namaAyah: data.namaAyah,
          pekerjaanAyah: data.pekerjaanAyah ?? null,
          namaIbu: data.namaIbu,
          pekerjaanIbu: data.pekerjaanIbu ?? null,
          noWhatsappOrtu: data.noWhatsappOrtu,
          asalTk: data.asalTk ?? null,
          status: "DRAFT",
        },
      });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/biodata");

  return {
    success: true,
    message: "Biodata calon siswa berhasil disimpan.",
    data: {
      id: pendaftaran.id,
      noPendaftaran: pendaftaran.noPendaftaran,
    },
  };
}

export async function submitPendaftaranAction(): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Sesi berakhir. Silakan login kembali." };
  }

  const pendaftaran = await prisma.pendaftaran.findUnique({
    where: { userId: session.user.id },
    include: { berkas: true },
  });

  if (!pendaftaran) {
    return {
      success: false,
      message: "Silakan lengkapi biodata calon siswa terlebih dahulu.",
    };
  }

  const updated = await prisma.pendaftaran.update({
    where: { id: pendaftaran.id },
    data: { status: "MENUNGGU_VERIFIKASI" },
  });

  const pesan = `Halo Bapak/Ibu Wali Murid, pendaftaran calon siswa *${updated.namaLengkap}* (No. ${updated.noPendaftaran}) di SD My Dolphin Christian School telah berhasil diajukan dan sedang menunggu verifikasi panitia.`;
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

  revalidatePath("/dashboard");
  revalidatePath("/admin/pendaftar");

  return {
    success: true,
    message: "Pendaftaran berhasil diajukan untuk proses verifikasi.",
  };
}
