"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { prisma } from "@/lib/prisma";
import { signIn, signOut } from "@/lib/auth";
import { loginSchema, registerSchema } from "@/lib/validators";
import type { ActionResult } from "@/types";

export async function loginAction(
  email: string,
  password: string
): Promise<ActionResult<{ redirectTo: string }>> {
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data login tidak valid",
    };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { role: true },
    });

    const redirectTo = user?.role === "ADMIN" ? "/admin" : "/dashboard";
    return {
      success: true,
      message: "Login berhasil",
      data: { redirectTo },
    };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Email atau password tidak sesuai.",
      };
    }
    throw error;
  }
}

export async function registerAction(input: {
  name: string;
  email: string;
  noWhatsapp: string;
  password: string;
}): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data registrasi tidak valid",
    };
  }

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  if (existing) {
    return {
      success: false,
      message: "Email sudah terdaftar. Silakan gunakan email lain atau masuk.",
    };
  }

  const hashedPassword = await bcrypt.hash(parsed.data.password, 10);

  await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      noWhatsapp: parsed.data.noWhatsapp,
      password: hashedPassword,
      role: "WALI_MURID",
    },
  });

  return {
    success: true,
    message: "Akun berhasil dibuat. Silakan masuk menggunakan email dan password Anda.",
  };
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
