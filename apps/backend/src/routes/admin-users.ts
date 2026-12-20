import { Hono } from "hono";
import bcrypt from "bcryptjs";
import { prisma } from "@spmb/db";
import { updateStaffAccountSchema, type StaffAccountItem } from "@spmb/shared";

export const adminUserRoutes = new Hono();

function serializeStaffUser(user: {
  id: string;
  name: string;
  email: string;
  role: "SUPERADMIN" | "ADMIN";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}): StaffAccountItem {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

adminUserRoutes.use("*", async (c, next) => {
  const role = c.req.header("x-staff-role");
  if (role !== "SUPERADMIN") {
    return c.json(
      { error: "Akses ditolak. Menu manajemen akun khusus Superadmin." },
      403
    );
  }
  await next();
});

adminUserRoutes.get("/", async (c) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: [{ role: "asc" }, { createdAt: "asc" }],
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

    return c.json({ users: users.map(serializeStaffUser) });
  } catch (error) {
    console.error("Failed to list staff accounts:", error);
    return c.json({ error: "Gagal memuat daftar akun." }, 500);
  }
});

adminUserRoutes.patch("/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const actorId = c.req.header("x-staff-id");
    const body = await c.req.json();
    const parsed = updateStaffAccountSchema.safeParse(body);

    if (!parsed.success) {
      return c.json(
        { error: parsed.error.issues[0]?.message ?? "Data akun tidak valid." },
        400
      );
    }

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return c.json({ error: "Akun staf tidak ditemukan." }, 404);
    }

    if (
      existing.role === "SUPERADMIN" &&
      parsed.data.isActive === false
    ) {
      return c.json(
        { error: "Akun Superadmin utama tidak dapat dinonaktifkan." },
        400
      );
    }

    if (actorId === id && parsed.data.isActive === false) {
      return c.json(
        { error: "Anda tidak dapat menonaktifkan akun Anda sendiri." },
        400
      );
    }

    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    const duplicate = await prisma.user.findFirst({
      where: { email: normalizedEmail, id: { not: id } },
      select: { id: true },
    });
    if (duplicate) {
      return c.json({ error: "Email sudah digunakan akun lain." }, 409);
    }

    const updateData: {
      name: string;
      email: string;
      isActive?: boolean;
      password?: string;
    } = {
      name: parsed.data.name,
      email: normalizedEmail,
    };

    if (typeof parsed.data.isActive === "boolean") {
      updateData.isActive = parsed.data.isActive;
    }

    if (parsed.data.password && parsed.data.password.length >= 6) {
      updateData.password = await bcrypt.hash(parsed.data.password, 10);
    }

    const updated = await prisma.user.update({
      where: { id },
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

    return c.json({ user: serializeStaffUser(updated) });
  } catch (error) {
    console.error("Failed to update staff account:", error);
    return c.json({ error: "Gagal memperbarui akun." }, 500);
  }
});
