import { Hono } from "hono";
import { prisma } from "@spmb/db";
import { updateSiteSettingsSchema } from "@spmb/shared";
import {
  getSiteSettings,
  invalidateSiteSettingsCache,
  recordAuditLog,
  serializeSiteSettings,
} from "../lib/site-settings";

export const adminSettingsRoutes = new Hono();

adminSettingsRoutes.use("*", async (c, next) => {
  const role = c.req.header("x-staff-role");
  if (role !== "ADMIN") {
    return c.json({ error: "Akses admin diperlukan." }, 401);
  }
  await next();
});

adminSettingsRoutes.get("/", async (c) => {
  const settings = await getSiteSettings(true);
  return c.json({ settings });
});

adminSettingsRoutes.patch("/", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = updateSiteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Data pengaturan tidak valid.",
        },
        400
      );
    }

    const data = parsed.data;
    const normalizedWa = data.whatsappNumber
      ? data.whatsappNumber.replace(/\D/g, "").replace(/^0/, "62")
      : undefined;

    const updated = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {
        ...(data.registrationOpen !== undefined
          ? { registrationOpen: data.registrationOpen }
          : {}),
        ...(data.statusCheckOpen !== undefined
          ? { statusCheckOpen: data.statusCheckOpen }
          : {}),
        ...(data.chatbotEnabled !== undefined
          ? { chatbotEnabled: data.chatbotEnabled }
          : {}),
        ...(data.academicYear !== undefined
          ? { academicYear: data.academicYear }
          : {}),
        ...(data.registrationWave !== undefined
          ? { registrationWave: data.registrationWave }
          : {}),
        ...(data.registrationQuota !== undefined
          ? { registrationQuota: data.registrationQuota }
          : {}),
        ...(data.registrationClosedMessage !== undefined
          ? { registrationClosedMessage: data.registrationClosedMessage }
          : {}),
        ...(data.announcementBannerEnabled !== undefined
          ? { announcementBannerEnabled: data.announcementBannerEnabled }
          : {}),
        ...(data.announcementBannerText !== undefined
          ? { announcementBannerText: data.announcementBannerText }
          : {}),
        ...(normalizedWa !== undefined ? { whatsappNumber: normalizedWa } : {}),
      },
      create: {
        id: "default",
        ...(data.registrationOpen !== undefined
          ? { registrationOpen: data.registrationOpen }
          : {}),
        ...(data.statusCheckOpen !== undefined
          ? { statusCheckOpen: data.statusCheckOpen }
          : {}),
        ...(data.chatbotEnabled !== undefined
          ? { chatbotEnabled: data.chatbotEnabled }
          : {}),
        ...(data.academicYear !== undefined
          ? { academicYear: data.academicYear }
          : {}),
        ...(data.registrationWave !== undefined
          ? { registrationWave: data.registrationWave }
          : {}),
        ...(data.registrationQuota !== undefined
          ? { registrationQuota: data.registrationQuota }
          : {}),
        ...(data.registrationClosedMessage !== undefined
          ? { registrationClosedMessage: data.registrationClosedMessage }
          : {}),
        ...(data.announcementBannerEnabled !== undefined
          ? { announcementBannerEnabled: data.announcementBannerEnabled }
          : {}),
        ...(data.announcementBannerText !== undefined
          ? { announcementBannerText: data.announcementBannerText }
          : {}),
        ...(normalizedWa !== undefined ? { whatsappNumber: normalizedWa } : {}),
      },
    });

    invalidateSiteSettingsCache();

    const changedKeys = Object.keys(data).join(", ");
    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "UPDATE_SETTINGS",
      target: "Pengaturan SPMB",
      detail: `Diperbarui: ${changedKeys || "pengaturan umum"}`,
    });

    return c.json({ settings: serializeSiteSettings(updated) });
  } catch (error) {
    console.error("Failed to update SiteSettings:", error);
    return c.json({ error: "Gagal menyimpan pengaturan situs." }, 500);
  }
});

adminSettingsRoutes.get("/audit-logs", async (c) => {
  try {
    const logs = await prisma.adminAuditLog.findMany({
      take: 25,
      orderBy: { createdAt: "desc" },
    });
    return c.json({
      logs: logs.map((entry) => ({
        id: entry.id,
        actorEmail: entry.actorEmail,
        action: entry.action,
        target: entry.target,
        detail: entry.detail,
        createdAt: entry.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Failed to fetch admin audit logs:", error);
    return c.json({ error: "Gagal memuat riwayat aktivitas." }, 500);
  }
});
