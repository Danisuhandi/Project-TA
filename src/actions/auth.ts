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

    const redirectTo =
      user?.role === "KEPALA_SEKOLAH" ? "/kepala-sekolah" : "/admin";

    return {
      success: true,
      message: "Login berhasil",
      data: { redirectTo },
    };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Email atau password staf tidak sesuai.",
      };
    }
    throw error;
  }
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
