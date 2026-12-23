import { prisma } from "@spmb/db";
import {
  DEFAULT_SITE_SETTINGS,
  type PublicSiteSettings,
} from "@spmb/shared";

let cachedSettings: { value: PublicSiteSettings; expiresAt: number } | null =
  null;
const CACHE_TTL_MS = 10_000;

export function serializeSiteSettings(
  row: {
    registrationOpen: boolean;
    statusCheckOpen: boolean;
    chatbotEnabled: boolean;
    academicYear: string;
    registrationWave: string;
    registrationQuota: number;
    registrationClosedMessage: string;
    announcementBannerEnabled: boolean;
    announcementBannerText: string;
    whatsappNumber: string;
    updatedAt: Date;
  },
  acceptedCount = 0
): PublicSiteSettings {
  const quotaFull = acceptedCount >= row.registrationQuota;
  return {
    registrationOpen: row.registrationOpen,
    statusCheckOpen: row.statusCheckOpen,
    chatbotEnabled: row.chatbotEnabled,
    academicYear: row.academicYear,
    registrationWave: row.registrationWave,
    registrationQuota: row.registrationQuota,
    acceptedCount,
    quotaFull,
    registrationClosedMessage: row.registrationClosedMessage,
    announcementBannerEnabled: row.announcementBannerEnabled,
    announcementBannerText: row.announcementBannerText,
    whatsappNumber: row.whatsappNumber,
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function isRegistrationAcceptingSubmissions(
  settings: PublicSiteSettings
): { open: boolean; reason?: string } {
  if (!settings.registrationOpen) {
    return { open: false, reason: settings.registrationClosedMessage };
  }
  if (settings.quotaFull) {
    return {
      open: false,
      reason: `Kuota pendaftaran TA ${settings.academicYear} (${settings.registrationQuota} siswa) telah terpenuhi. Silakan hubungi panitia melalui WhatsApp untuk informasi gelombang berikutnya.`,
    };
  }
  return { open: true };
}

export function invalidateSiteSettingsCache(): void {
  cachedSettings = null;
}

export async function getSiteSettings(
  bypassCache = false
): Promise<PublicSiteSettings> {
  const now = Date.now();
  if (!bypassCache && cachedSettings && cachedSettings.expiresAt > now) {
    return cachedSettings.value;
  }

  try {
    const [row, acceptedCount] = await Promise.all([
      prisma.siteSettings.upsert({
        where: { id: "default" },
        update: {},
        create: { id: "default" },
      }),
      prisma.registration.count({ where: { status: "DITERIMA" } }),
    ]);
    const serialized = serializeSiteSettings(row, acceptedCount);
    cachedSettings = { value: serialized, expiresAt: now + CACHE_TTL_MS };
    return serialized;
  } catch (error) {
    console.error("Failed to read SiteSettings, falling back to defaults:", error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function recordAuditLog(input: {
  actorEmail?: string | null;
  action: string;
  target: string;
  detail?: string;
}): Promise<void> {
  try {
    await prisma.adminAuditLog.create({
      data: {
        actorEmail: input.actorEmail?.trim() || "admin@sdmydolphin.sch.id",
        action: input.action,
        target: input.target,
        detail: input.detail ?? null,
      },
    });
  } catch (error) {
    console.warn("Failed to record AdminAuditLog:", error);
  }
}
