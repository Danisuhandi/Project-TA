import { Hono } from "hono";
import { prisma, type Prisma, type RegistrationStatus } from "@spmb/db";
import {
  updateRegistrationReviewSchema,
  UPLOAD_FIELD_RULES,
  type AdminOverviewStats,
} from "@spmb/shared";
import { deleteSpmbFile } from "@spmb/storage";
import {
  serializeAdminDetail,
  serializeAdminListItem,
} from "../lib/admin-serializer";
import {
  invalidateSiteSettingsCache,
  recordAuditLog,
} from "../lib/site-settings";

export const adminRegistrationRoutes = new Hono();

adminRegistrationRoutes.use("*", async (c, next) => {
  const role = c.req.header("x-staff-role");
  if (role !== "ADMIN") {
    return c.json({ error: "Akses admin diperlukan." }, 401);
  }
  await next();
});

const VALID_STATUSES = new Set<RegistrationStatus>([
  "MENUNGGU_VERIFIKASI",
  "PERLU_REVISI_BERKAS",
  "DITERIMA",
]);

function buildFilterWhere(
  search: string,
  statusParam: string,
  jalurParam = ""
): Prisma.RegistrationWhereInput {
  const conditions: Prisma.RegistrationWhereInput[] = [];

  if (statusParam && VALID_STATUSES.has(statusParam as RegistrationStatus)) {
    conditions.push({ status: statusParam as RegistrationStatus });
  }

  if (jalurParam === "pindahan") {
    conditions.push({
      jenisPendaftaran: { contains: "pindah", mode: "insensitive" },
    });
  } else if (jalurParam === "baru") {
    conditions.push({
      NOT: { jenisPendaftaran: { contains: "pindah", mode: "insensitive" } },
    });
  }

  if (search) {
    const digits = search.replace(/\D/g, "");
    const orFilters: Prisma.RegistrationWhereInput[] = [
      { registrationNumber: { contains: search, mode: "insensitive" } },
      { namaLengkap: { contains: search, mode: "insensitive" } },
      { namaAyah: { contains: search, mode: "insensitive" } },
      { namaIbu: { contains: search, mode: "insensitive" } },
      { sekolahAsal: { contains: search, mode: "insensitive" } },
    ];
    if (digits.length >= 3) {
      orFilters.push({ noHpWhatsapp: { contains: digits } });
    }
    conditions.push({ OR: orFilters });
  }

  return conditions.length > 0 ? { AND: conditions } : {};
}

adminRegistrationRoutes.get("/overview", async (c) => {
  try {
    const [total, menunggu, revisi, diterima, totalStaff, activeStaff, recent] =
      await Promise.all([
        prisma.registration.count(),
        prisma.registration.count({ where: { status: "MENUNGGU_VERIFIKASI" } }),
        prisma.registration.count({ where: { status: "PERLU_REVISI_BERKAS" } }),
        prisma.registration.count({ where: { status: "DITERIMA" } }),
        prisma.user.count(),
        prisma.user.count({ where: { isActive: true } }),
        prisma.registration.findMany({
          take: 6,
          orderBy: { createdAt: "desc" },
          include: { documents: true },
        }),
      ]);

    const stats: AdminOverviewStats = {
      total,
      menungguVerifikasi: menunggu,
      perluRevisi: revisi,
      diterima,
      totalStaff,
      activeStaff,
    };

    return c.json({
      stats,
      recentRegistrations: recent.map(serializeAdminListItem),
    });
  } catch (error) {
    console.error("Failed to load admin overview:", error);
    return c.json({ error: "Gagal memuat ringkasan dasbor." }, 500);
  }
});

adminRegistrationRoutes.get("/registrations/export", async (c) => {
  try {
    const search = c.req.query("search")?.trim() ?? "";
    const statusParam = c.req.query("status")?.trim() ?? "";
    const jalurParam = c.req.query("jalur")?.trim() ?? "";
    const where = buildFilterWhere(search, statusParam, jalurParam);

    const records = await prisma.registration.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: { documents: true },
    });

    const items = await Promise.all(records.map(serializeAdminDetail));
    return c.json({ items });
  } catch (error) {
    console.error("Failed to export registrations:", error);
    return c.json({ error: "Gagal menyiapkan data ekspor." }, 500);
  }
});

adminRegistrationRoutes.get("/registrations", async (c) => {
  try {
    const search = c.req.query("search")?.trim() ?? "";
    const statusParam = c.req.query("status")?.trim() ?? "";
    const jalurParam = c.req.query("jalur")?.trim() ?? "";
    const page = Math.max(1, Number(c.req.query("page") ?? 1) || 1);
    const limit = Math.min(
      50,
      Math.max(1, Number(c.req.query("limit") ?? 10) || 10)
    );
    const where = buildFilterWhere(search, statusParam, jalurParam);

    const [total, records] = await Promise.all([
      prisma.registration.count({ where }),
      prisma.registration.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { documents: true },
      }),
    ]);

    return c.json({
      items: records.map(serializeAdminListItem),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    console.error("Failed to list registrations:", error);
    return c.json({ error: "Gagal memuat daftar pendaftar." }, 500);
  }
});

adminRegistrationRoutes.get("/registrations/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const record = await prisma.registration.findUnique({
      where: { id },
      include: { documents: true },
    });

    if (!record) {
      return c.json({ error: "Data pendaftar tidak ditemukan." }, 404);
    }

    return c.json({ registration: await serializeAdminDetail(record) });
  } catch (error) {
    console.error("Failed to fetch registration detail:", error);
    return c.json({ error: "Gagal memuat detail pendaftar." }, 500);
  }
});

adminRegistrationRoutes.patch("/registrations/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const parsed = updateRegistrationReviewSchema.safeParse(body);

    if (!parsed.success) {
      return c.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Data verifikasi tidak valid.",
        },
        400
      );
    }

    const existing = await prisma.registration.findUnique({
      where: { id },
      include: { documents: true },
    });

    if (!existing) {
      return c.json({ error: "Data pendaftar tidak ditemukan." }, 404);
    }

    const { status, nis, entryDate, committeeNote, documents } = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      if (documents && documents.length > 0) {
        for (const docUpdate of documents) {
          const rule = UPLOAD_FIELD_RULES[docUpdate.key];
          if (!rule) continue;
          await tx.registrationDocument.updateMany({
            where: { registrationId: id, docKey: rule.prismaKey },
            data: {
              status: docUpdate.status,
              note: docUpdate.note?.trim() || null,
            },
          });
        }
      }

      return tx.registration.update({
        where: { id },
        data: {
          status,
          nis: nis?.trim() || null,
          entryDate: entryDate?.trim() || null,
          committeeNote,
        },
        include: { documents: true },
      });
    });

    invalidateSiteSettingsCache();

    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "VERIFY_REGISTRATION",
      target: updated.registrationNumber,
      detail: `${updated.namaLengkap} → ${status}`,
    });

    return c.json({ registration: await serializeAdminDetail(updated) });
  } catch (error) {
    console.error("Failed to update registration review:", error);
    return c.json({ error: "Gagal menyimpan hasil verifikasi." }, 500);
  }
});

adminRegistrationRoutes.delete("/registrations/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const existing = await prisma.registration.findUnique({
      where: { id },
      include: { documents: true },
    });

    if (!existing) {
      return c.json({ error: "Data pendaftar tidak ditemukan." }, 404);
    }

    await prisma.registration.delete({ where: { id } });

    await Promise.allSettled(
      existing.documents.map((doc) => deleteSpmbFile(doc.objectKey))
    );

    invalidateSiteSettingsCache();

    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "DELETE_REGISTRATION",
      target: existing.registrationNumber,
      detail: `Hapus pendaftar ${existing.namaLengkap}`,
    });

    return c.json({ deleted: true, id });
  } catch (error) {
    console.error("Failed to delete registration:", error);
    return c.json({ error: "Gagal menghapus data pendaftar." }, 500);
  }
});
