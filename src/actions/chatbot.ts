"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { knowledgeSchema } from "@/lib/validators";
import type { ActionResult } from "@/types";

export async function createKnowledgeAction(
  rawData: unknown
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { success: false, message: "Akses ditolak." };
  }

  const parsed = knowledgeSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data knowledge tidak valid",
    };
  }

  await prisma.knowledgeBase.create({
    data: parsed.data,
  });

  revalidatePath("/admin/chatbot");
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message: "Basis pengetahuan chatbot berhasil ditambahkan.",
  };
}

export async function toggleKnowledgeAction(
  id: string,
  isActive: boolean
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { success: false, message: "Akses ditolak." };
  }

  await prisma.knowledgeBase.update({
    where: { id },
    data: { isActive },
  });

  revalidatePath("/admin/chatbot");
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message: "Status pengetahuan chatbot diperbarui.",
  };
}

export async function deleteKnowledgeAction(id: string): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { success: false, message: "Akses ditolak." };
  }

  await prisma.knowledgeBase.delete({
    where: { id },
  });

  revalidatePath("/admin/chatbot");
  revalidatePath("/kepala-sekolah");

  return {
    success: true,
    message: "Basis pengetahuan chatbot berhasil dihapus.",
  };
}
