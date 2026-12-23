import { z } from "zod";

export interface PublicSiteSettings {
  registrationOpen: boolean;
  statusCheckOpen: boolean;
  chatbotEnabled: boolean;
  academicYear: string;
  registrationWave: string;
  registrationQuota: number;
  acceptedCount?: number;
  quotaFull?: boolean;
  registrationClosedMessage: string;
  announcementBannerEnabled: boolean;
  announcementBannerText: string;
  whatsappNumber: string;
  updatedAt: string;
}

export const DEFAULT_SITE_SETTINGS: PublicSiteSettings = {
  registrationOpen: true,
  statusCheckOpen: true,
  chatbotEnabled: true,
  academicYear: "2027/2028",
  registrationWave: "Gelombang I",
  registrationQuota: 60,
  acceptedCount: 0,
  quotaFull: false,
  registrationClosedMessage:
    "Pendaftaran SPMB SD My Dolphin Christian School saat ini sedang ditutup. Silakan hubungi panitia melalui WhatsApp untuk informasi jadwal gelombang berikutnya.",
  announcementBannerEnabled: false,
  announcementBannerText: "",
  whatsappNumber: "628127249733",
  updatedAt: "",
};

export const updateSiteSettingsSchema = z.object({
  registrationOpen: z.boolean().optional(),
  statusCheckOpen: z.boolean().optional(),
  chatbotEnabled: z.boolean().optional(),
  academicYear: z
    .string()
    .trim()
    .min(4, "Tahun ajaran minimal 4 karakter")
    .max(30)
    .optional(),
  registrationWave: z
    .string()
    .trim()
    .min(2, "Gelombang minimal 2 karakter")
    .max(80)
    .optional(),
  registrationQuota: z.number().int().min(1).max(1000).optional(),
  registrationClosedMessage: z
    .string()
    .trim()
    .min(10, "Pesan penutupan minimal 10 karakter")
    .max(400)
    .optional(),
  announcementBannerEnabled: z.boolean().optional(),
  announcementBannerText: z.string().trim().max(220).optional(),
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{8,20}$/, "Format nomor WhatsApp tidak valid")
    .optional(),
});

export type UpdateSiteSettingsInput = z.infer<typeof updateSiteSettingsSchema>;

export const updateAdminProfileSchema = z
  .object({
    name: z.string().trim().min(2, "Nama minimal 2 karakter").max(80),
    email: z.string().trim().email("Format email tidak valid"),
    currentPassword: z.string().trim().optional(),
    newPassword: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword && data.newPassword.length > 0) {
      if (data.newPassword.length < 10) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["newPassword"],
          message: "Kata sandi baru minimal 10 karakter.",
        });
      }
      if (!/[A-Z]/.test(data.newPassword) || !/[a-z]/.test(data.newPassword) || !/[0-9]/.test(data.newPassword)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["newPassword"],
          message:
            "Kata sandi baru harus mengandung huruf besar, huruf kecil, dan angka.",
        });
      }
      if (!data.currentPassword || data.currentPassword.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["currentPassword"],
          message: "Masukkan kata sandi saat ini untuk mengganti kata sandi.",
        });
      }
    }
  });

export type UpdateAdminProfileInput = z.infer<typeof updateAdminProfileSchema>;

export interface AdminAuditLogItem {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  detail: string | null;
  createdAt: string;
}
