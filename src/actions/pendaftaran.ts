"use server";

import { revalidatePath } from "next/cache";
import { Prisma, type JenisBerkas } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  berkasItemSchema,
  checkStatusSchema,
  publicRegistrationSchema,
} from "@/lib/validators";
import { sendWhatsAppNotification } from "@/lib/notification";
import type { ActionResult, RegistrationWithRelations } from "@/types";

const JENIS_BERKAS_LABEL: Record<JenisBerkas, string> = {
  AKTA_KELAHIRAN: "Akta Kelahiran",
  KARTU_KELUARGA: "Kartu Keluarga",
  KTP_ORANG_TUA: "KTP Orang Tua",
  PAS_FOTO: "Pas Foto",
  SURAT_KETERANGAN_TK: "Surat Keterangan TK/PAUD",
};

function generateAccessPin(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function generateNextRegistrationCode(prefix = "SPMB-2027-"): Promise<string> {
  const existing = await prisma.registration.findMany({
    where: { registrationCode: { startsWith: prefix } },
    select: { registrationCode: true },
  });

  let maxNum = 0;
  for (const row of existing) {
    const suffix = row.registrationCode.slice(prefix.length);
    const parsed = Number.parseInt(suffix, 10);
    if (!Number.isNaN(parsed) && parsed > maxNum) {
      maxNum = parsed;
    }
  }

  return `${prefix}${String(maxNum + 1).padStart(3, "0")}`;
}

export interface SubmitRegistrationResult {
  registrationCode: string;
  accessPin: string;
  namaLengkap: string;
  noWhatsappOrtu: string;
  waStatus: string;
}

export async function submitPublicRegistrationAction(
  rawData: unknown
): Promise<ActionResult<SubmitRegistrationResult>> {
  const parsed = publicRegistrationSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data pendaftaran belum lengkap atau tidak valid.",
    };
  }

  const data = parsed.data;

  const existingNik = await prisma.registration.findUnique({
    where: { nik: data.nik },
    select: { id: true },
  });

  if (existingNik) {
    return {
      success: false,
      message:
        "NIK calon siswa sudah terdaftar sebelumnya. Gunakan Tab Cek Status & Revisi Berkas dengan Kode Pendaftaran dan PIN Anda.",
    };
  }

  // Deduplicate uploaded berkas by jenisBerkas
  const uniqueBerkasMap = new Map<
    JenisBerkas,
    { jenisBerkas: JenisBerkas; fileName: string; fileUrl: string }
  >();
  for (const item of data.berkas) {
    uniqueBerkasMap.set(item.jenisBerkas, item);
  }
  const berkasRows = Array.from(uniqueBerkasMap.values());

  const accessPin = generateAccessPin();
  let created: {
    id: string;
    registrationCode: string;
    accessPin: string;
    namaLengkap: string;
    noWhatsappOrtu: string;
  } | null = null;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const registrationCode = await generateNextRegistrationCode();
    try {
      created = await prisma.$transaction(async (tx) => {
        return tx.registration.create({
          data: {
            registrationCode,
            accessPin,
            namaLengkap: data.namaLengkap,
            namaPanggilan: data.namaPanggilan || null,
            nik: data.nik,
            tempatLahir: data.tempatLahir,
            tanggalLahir: new Date(data.tanggalLahir),
            jenisKelamin: data.jenisKelamin,
            agama: data.agama,
            anakKe: data.anakKe ?? null,
            alamat: data.alamat,
            namaAyah: data.namaAyah,
            pekerjaanAyah: data.pekerjaanAyah || null,
            namaIbu: data.namaIbu,
            pekerjaanIbu: data.pekerjaanIbu || null,
            noWhatsappOrtu: data.noWhatsappOrtu,
            asalTk: data.asalTk || null,
            tahunAjaran: "2027/2028",
            status: "MENUNGGU_VERIFIKASI",
            berkas: {
              create: berkasRows.map((b) => ({
                jenisBerkas: b.jenisBerkas,
                fileName: b.fileName,
                fileUrl: b.fileUrl,
                status: "MENUNGGU",
              })),
            },
          },
          select: {
            id: true,
            registrationCode: true,
            accessPin: true,
            namaLengkap: true,
            noWhatsappOrtu: true,
          },
        });
      });
      break;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002" &&
        attempt < 2
      ) {
        continue;
      }
      throw error;
    }
  }

  if (!created) {
    return {
      success: false,
      message: "Gagal membuat kode pendaftaran unik. Silakan coba kembali.",
    };
  }

  const pesan = [
    "SPMB SD My Dolphin Christian School Bandar Lampung",
    "",
    `Pendaftaran calon siswa *${created.namaLengkap}* berhasil diterima dan sedang menunggu verifikasi Tata Usaha.`,
    "",
    `Kode Pendaftaran: *${created.registrationCode}*`,
    `PIN Akses (6 Digit): *${created.accessPin}*`,
    "",
    "Simpan Kode Pendaftaran dan PIN ini untuk mengecek status verifikasi atau mengunggah ulang berkas jika ada revisi melalui Tab *Cek Status & Revisi Berkas* di portal SPMB.",
  ].join("\n");

  const waResult = await sendWhatsAppNotification({
    target: created.noWhatsappOrtu,
    message: pesan,
  });

  await prisma.notificationLog.create({
    data: {
      registrationId: created.id,
      noTujuan: created.noWhatsappOrtu,
      pesan,
      statusKirim: waResult.status,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/pendaftar");
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message:
      "Pendaftaran berhasil dikirim. Simpan Kode Pendaftaran dan PIN 6 Digit Anda.",
    data: {
      registrationCode: created.registrationCode,
      accessPin: created.accessPin,
      namaLengkap: created.namaLengkap,
      noWhatsappOrtu: created.noWhatsappOrtu,
      waStatus: waResult.status,
    },
  };
}

export async function checkRegistrationStatusAction(
  rawData: unknown
): Promise<ActionResult<RegistrationWithRelations>> {
  const parsed = checkStatusSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ??
        "Kode Pendaftaran dan PIN 6 Digit wajib diisi.",
    };
  }

  const normalizedCode = parsed.data.registrationCode.trim().toUpperCase();
  const normalizedPin = parsed.data.accessPin.trim();

  const registration = await prisma.registration.findUnique({
    where: { registrationCode: normalizedCode },
    include: {
      berkas: { orderBy: { uploadedAt: "asc" } },
      notificationLogs: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });

  if (!registration || registration.accessPin !== normalizedPin) {
    return {
      success: false,
      message:
        "Data pendaftaran tidak ditemukan atau PIN 6 Digit tidak sesuai.",
    };
  }

  return {
    success: true,
    message: "Data pendaftaran ditemukan.",
    data: registration,
  };
}

export async function reuploadBerkasPublicAction(input: {
  registrationCode: string;
  accessPin: string;
  jenisBerkas: JenisBerkas;
  fileName: string;
  fileUrl: string;
}): Promise<ActionResult<RegistrationWithRelations>> {
  const credParsed = checkStatusSchema.safeParse({
    registrationCode: input.registrationCode,
    accessPin: input.accessPin,
  });
  if (!credParsed.success) {
    return {
      success: false,
      message: "Kredensial Kode Pendaftaran atau PIN tidak valid.",
    };
  }

  const fileParsed = berkasItemSchema.safeParse({
    jenisBerkas: input.jenisBerkas,
    fileName: input.fileName,
    fileUrl: input.fileUrl,
  });
  if (!fileParsed.success) {
    return {
      success: false,
      message: fileParsed.error.issues[0]?.message ?? "Data berkas tidak valid.",
    };
  }

  const normalizedCode = credParsed.data.registrationCode.trim().toUpperCase();
  const normalizedPin = credParsed.data.accessPin.trim();

  const registration = await prisma.registration.findUnique({
    where: { registrationCode: normalizedCode },
    include: { berkas: true },
  });

  if (!registration || registration.accessPin !== normalizedPin) {
    return {
      success: false,
      message: "Kode Pendaftaran atau PIN tidak sesuai.",
    };
  }

  const existingBerkas = registration.berkas.find(
    (b) => b.jenisBerkas === fileParsed.data.jenisBerkas
  );

  if (existingBerkas?.status === "VALID") {
    return {
      success: false,
      message: `Berkas ${JENIS_BERKAS_LABEL[fileParsed.data.jenisBerkas]} sudah dinyatakan VALID dan tidak perlu diunggah ulang.`,
    };
  }

  await prisma.berkas.upsert({
    where: {
      registrationId_jenisBerkas: {
        registrationId: registration.id,
        jenisBerkas: fileParsed.data.jenisBerkas,
      },
    },
    update: {
      fileName: fileParsed.data.fileName,
      fileUrl: fileParsed.data.fileUrl,
      status: "MENUNGGU",
      catatan: null,
    },
    create: {
      registrationId: registration.id,
      jenisBerkas: fileParsed.data.jenisBerkas,
      fileName: fileParsed.data.fileName,
      fileUrl: fileParsed.data.fileUrl,
      status: "MENUNGGU",
    },
  });

  // Check if all remaining documents are no longer REVISI
  const remainingRevisi = await prisma.berkas.count({
    where: {
      registrationId: registration.id,
      status: "REVISI",
    },
  });

  if (remainingRevisi === 0 && registration.status === "PERLU_PERBAIKAN") {
    await prisma.registration.update({
      where: { id: registration.id },
      data: { status: "MENUNGGU_VERIFIKASI" },
    });
  }

  const updatedRegistration = await prisma.registration.findUnique({
    where: { id: registration.id },
    include: {
      berkas: { orderBy: { uploadedAt: "asc" } },
      notificationLogs: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/pendaftar");
  revalidatePath(`/admin/pendaftar/${registration.id}`);
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message: `Berkas ${JENIS_BERKAS_LABEL[fileParsed.data.jenisBerkas]} berhasil diperbarui dan menunggu verifikasi Tata Usaha.`,
    data: updatedRegistration ?? undefined,
  };
}
