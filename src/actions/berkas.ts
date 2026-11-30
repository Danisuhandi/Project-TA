"use server";

import { revalidatePath } from "next/cache";
import type { JenisBerkas } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types";

export async function saveBerkasAction(input: {
  jenisBerkas: JenisBerkas;
  fileName: string;
  fileUrl: string;
}): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Sesi berakhir. Silakan login kembali." };
  }

  const pendaftaran = await prisma.pendaftaran.findUnique({
    where: { userId: session.user.id },
  });

  if (!pendaftaran) {
    return {
      success: false,
      message: "Harap isi biodata calon siswa terlebih dahulu sebelum mengunggah berkas.",
    };
  }

  await prisma.berkas.upsert({
    where: {
      pendaftaranId_jenisBerkas: {
        pendaftaranId: pendaftaran.id,
        jenisBerkas: input.jenisBerkas,
      },
    },
    update: {
      fileName: input.fileName,
      fileUrl: input.fileUrl,
      status: "MENUNGGU",
      catatan: null,
    },
    create: {
      pendaftaranId: pendaftaran.id,
      jenisBerkas: input.jenisBerkas,
      fileName: input.fileName,
      fileUrl: input.fileUrl,
      status: "MENUNGGU",
    },
  });

  revalidatePath("/dashboard/berkas");
  revalidatePath("/dashboard");

  return {
    success: true,
    message: "Berkas berhasil disimpan.",
  };
}

export async function deleteBerkasAction(berkasId: string): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Unauthorized" };
  }

  const berkas = await prisma.berkas.findUnique({
    where: { id: berkasId },
    include: { pendaftaran: true },
  });

  if (!berkas || berkas.pendaftaran.userId !== session.user.id) {
    return { success: false, message: "Berkas tidak ditemukan." };
  }

  await prisma.berkas.delete({ where: { id: berkasId } });

  revalidatePath("/dashboard/berkas");
  revalidatePath("/dashboard");

  return {
    success: true,
    message: "Berkas berhasil dihapus.",
  };
}
