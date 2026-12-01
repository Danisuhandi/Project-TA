"use server";

import { revalidatePath } from "next/cache";
import type { JenisBerkas } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { verifikasiBerkasSchema, verifikasiSchema } from "@/lib/validators";
import { sendWhatsAppNotification } from "@/lib/notification";
import type { ActionResult } from "@/types";

const JENIS_BERKAS_LABEL: Record<JenisBerkas, string> = {
  AKTA_KELAHIRAN: "Akta Kelahiran",
  KARTU_KELUARGA: "Kartu Keluarga",
  KTP_ORANG_TUA: "KTP Orang Tua",
  PAS_FOTO: "Pas Foto",
  SURAT_KETERANGAN_TK: "Surat Keterangan TK/PAUD",
};

export async function verifikasiPendaftaranAction(
  rawData: unknown
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return {
      success: false,
      message: "Akses ditolak. Hanya Tata Usaha yang dapat memverifikasi.",
    };
  }

  const parsed = verifikasiSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ?? "Input verifikasi tidak valid",
    };
  }

  const { registrationId, status, catatanAdmin } = parsed.data;

  const updated = await prisma.registration.update({
    where: { id: registrationId },
    data: {
      status,
      catatanAdmin: catatanAdmin?.trim() ? catatanAdmin.trim() : null,
    },
  });

  const statusTextMap: Record<typeof status, string> = {
    MENUNGGU_VERIFIKASI: "Menunggu Verifikasi",
    PERLU_PERBAIKAN: "Perlu Perbaikan Berkas",
    DITERIMA: "DITERIMA",
    DITOLAK: "BELUM DITERIMA",
  };

  const pesan = [
    "Informasi SPMB SD My Dolphin Christian School Bandar Lampung",
    `Kode Pendaftaran: *${updated.registrationCode}*`,
    `Nama Calon Siswa: *${updated.namaLengkap}*`,
    `Status Terkini: *${statusTextMap[status]}*`,
    catatanAdmin?.trim() ? `Catatan Tata Usaha: ${catatanAdmin.trim()}` : "",
    `Silakan cek detail progres atau unggah ulang berkas revisi melalui Tab *Cek Status & Revisi Berkas* menggunakan Kode Pendaftaran (${updated.registrationCode}) dan PIN (${updated.accessPin}).`,
  ]
    .filter(Boolean)
    .join("\n");

  const waResult = await sendWhatsAppNotification({
    target: updated.noWhatsappOrtu,
    message: pesan,
  });

  await prisma.notificationLog.create({
    data: {
      registrationId: updated.id,
      noTujuan: updated.noWhatsappOrtu,
      pesan,
      statusKirim: waResult.status,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/pendaftar");
  revalidatePath(`/admin/pendaftar/${registrationId}`);
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message: `Status pendaftar berhasil diperbarui menjadi ${statusTextMap[status]} dan notifikasi WhatsApp telah diproses.`,
  };
}

export async function verifikasiBerkasItemAction(
  rawData: unknown
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return {
      success: false,
      message: "Akses ditolak. Hanya Tata Usaha yang dapat memverifikasi berkas.",
    };
  }

  const parsed = verifikasiBerkasSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data verifikasi berkas tidak valid.",
    };
  }

  const { berkasId, status, catatan } = parsed.data;
  const trimmedCatatan = catatan?.trim() ?? "";

  if (status === "REVISI" && !trimmedCatatan) {
    return {
      success: false,
      message: "Harap isi catatan perbaikan saat menandai berkas sebagai REVISI.",
    };
  }

  const berkas = await prisma.berkas.update({
    where: { id: berkasId },
    data: {
      status,
      catatan: status === "REVISI" ? trimmedCatatan : trimmedCatatan || null,
    },
    include: {
      registration: true,
    },
  });

  if (status === "REVISI") {
    if (
      berkas.registration.status !== "DITERIMA" &&
      berkas.registration.status !== "DITOLAK"
    ) {
      await prisma.registration.update({
        where: { id: berkas.registrationId },
        data: { status: "PERLU_PERBAIKAN" },
      });
    }

    const docLabel = JENIS_BERKAS_LABEL[berkas.jenisBerkas];
    const pesan = [
      "Pemberitahuan Revisi Berkas SPMB SD My Dolphin Christian School",
      `Kode Pendaftaran: *${berkas.registration.registrationCode}*`,
      `Nama Calon Siswa: *${berkas.registration.namaLengkap}*`,
      `Dokumen Perlu Revisi: *${docLabel}*`,
      `Catatan Tata Usaha: ${trimmedCatatan}`,
      "",
      `Silakan unggah ulang dokumen tersebut melalui portal SPMB pada Tab *Cek Status & Revisi Berkas* menggunakan Kode Pendaftaran (${berkas.registration.registrationCode}) dan PIN (${berkas.registration.accessPin}).`,
    ].join("\n");

    const waResult = await sendWhatsAppNotification({
      target: berkas.registration.noWhatsappOrtu,
      message: pesan,
    });

    await prisma.notificationLog.create({
      data: {
        registrationId: berkas.registrationId,
        noTujuan: berkas.registration.noWhatsappOrtu,
        pesan,
        statusKirim: waResult.status,
      },
    });
  }

  revalidatePath("/admin");
  revalidatePath("/admin/pendaftar");
  revalidatePath(`/admin/pendaftar/${berkas.registrationId}`);
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message:
      status === "REVISI"
        ? "Berkas ditandai REVISI dan notifikasi WhatsApp otomatis dikirim ke orang tua."
        : "Berkas berhasil diverifikasi sebagai VALID.",
  };
}
