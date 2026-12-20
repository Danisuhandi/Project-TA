"use server";

import { AuthError } from "next-auth";
import { loginSchema } from "@spmb/shared";
import { signIn, signOut } from "@/lib/auth";
import { verifyStaffCredentialsWithError } from "@/lib/api-client";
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
    const { user, error } = await verifyStaffCredentialsWithError(
      normalizedEmail,
      parsed.data.password
    );
    if (!user) {
      return {
        success: false,
        message: error ?? "Email atau kata sandi tidak sesuai.",
      };
    }

    await signIn("credentials", {
      email: normalizedEmail,
      password: parsed.data.password,
      redirect: false,
    });

    return {
      success: true,
      message: "Autentikasi berhasil.",
      data: { redirectTo: "/admin" },
    };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: "Email atau kata sandi tidak sesuai.",
      };
    }
    throw error;
  }
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login-staf" });
}
