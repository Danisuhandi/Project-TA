import { Hono } from "hono";
import bcrypt from "bcryptjs";
import { prisma } from "@spmb/db";
import { updateAdminProfileSchema } from "@spmb/shared";
import { recordAuditLog } from "../lib/site-settings";

export const adminUserRoutes = new Hono();

adminUserRoutes.use("*", async (c, next) => {
  const role = c.req.header("x-staff-role");
  if (role !== "ADMIN") {
    return c.json({ error: "Akses admin diperlukan." }, 401);
  }
  await next();
});

adminUserRoutes.get("/", async (c) => {
  try {
    const staffId = c.req.header("x-staff-id");
    const user = staffId
      ? await prisma.user.findUnique({
          where: { id: staffId },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
            updatedAt: true,
          },
        })
      : await prisma.user.findFirst({
          where: { role: "ADMIN" },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
            updatedAt: true,
          },
        });

    if (!user) {
      return c.json({ error: "Akun admin tidak ditemukan." }, 404);
    }

    return c.json({
      account: {
        ...user,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Failed to fetch admin account:", error);
    return c.json({ error: "Gagal memuat profil akun admin." }, 500);
  }
});

adminUserRoutes.patch("/", async (c) => {
  try {
    const staffId = c.req.header("x-staff-id");
    if (!staffId) {
      return c.json({ error: "Identitas sesi admin tidak ditemukan." }, 401);
    }

    const body = await c.req.json();
    const parsed = updateAdminProfileSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: parsed.error.issues[0]?.message ?? "Data akun tidak valid." },
        400
      );
    }

    const existing = await prisma.user.findUnique({ where: { id: staffId } });
    if (!existing) {
      return c.json({ error: "Akun admin tidak ditemukan." }, 404);
    }

    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    const duplicate = await prisma.user.findFirst({
      where: { email: normalizedEmail, id: { not: staffId } },
      select: { id: true },
    });
    if (duplicate) {
      return c.json({ error: "Email sudah digunakan akun lain." }, 409);
    }

    const updateData: {
      name: string;
      email: string;
      password?: string;
    } = {
      name: parsed.data.name,
      email: normalizedEmail,
    };

    let passwordChanged = false;
    if (parsed.data.newPassword && parsed.data.newPassword.length > 0) {
      const validCurrent = await bcrypt.compare(
        parsed.data.currentPassword ?? "",
        existing.password
      );
      if (!validCurrent) {
        return c.json(
          { error: "Kata sandi saat ini tidak sesuai." },
          400
        );
      }
      updateData.password = await bcrypt.hash(parsed.data.newPassword, 12);
      passwordChanged = true;
    }

    const updated = await prisma.user.update({
      where: { id: staffId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await recordAuditLog({
      actorEmail: updated.email,
      action: passwordChanged ? "CHANGE_PASSWORD" : "UPDATE_ACCOUNT",
      target: updated.email,
      detail: passwordChanged
        ? "Kata sandi & profil admin diperbarui"
        : `Nama/email admin diperbarui (${updated.name})`,
    });

    return c.json({
      account: {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Failed to update admin account:", error);
    return c.json({ error: "Gagal memperbarui profil akun." }, 500);
  }
});
