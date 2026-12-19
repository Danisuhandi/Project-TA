"use server";

import { AuthError } from "next-auth";
import { prisma } from "@/lib/prisma";
import { signIn, signOut } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import type { ActionResult } from "@/types";

export async function loginAction(
  email: string,
  password: string
): Promise<ActionResult<{ redirectTo: string }>> {
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Data login tidak valid.",
    };
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  try {
    await signIn("credentials", {
      email: normalizedEmail,
      password: parsed.data.password,
      redirect: false,
    });

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: { role: true },
    });

    const redirectTo =
      user?.role === "KEPALA_SEKOLAH" ? "/kepala-sekolah" : "/admin";

    return {
      success: true,
      message: "Autentikasi berhasil.",
      data: { redirectTo },
    };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Email atau kata sandi staf tidak sesuai.",
      };
    }
    throw error;
  }
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login-staf" });
}
