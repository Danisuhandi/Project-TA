import { Hono } from "hono";
import bcrypt from "bcryptjs";
import { prisma } from "@spmb/db";
import { loginSchema } from "@spmb/shared";

export const authRoutes = new Hono();

authRoutes.post("/verify", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: parsed.error.issues[0]?.message ?? "Data login tidak valid." },
        400
      );
    }

    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return c.json({ error: "Email atau kata sandi tidak sesuai." }, 401);
    }

    if (!user.isActive) {
      return c.json(
        { error: "Akun ini sedang dinonaktifkan oleh Superadmin." },
        403
      );
    }

    const passwordMatch = await bcrypt.compare(
      parsed.data.password,
      user.password
    );
    if (!passwordMatch) {
      return c.json({ error: "Email atau kata sandi tidak sesuai." }, 401);
    }

    return c.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("Failed to verify staff credentials:", error);
    return c.json({ error: "Gagal memverifikasi kredensial staf." }, 500);
  }
});
