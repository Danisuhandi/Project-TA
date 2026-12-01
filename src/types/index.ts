import type {
  Berkas,
  JenisBerkas,
  JenisKelamin,
  KnowledgeBase,
  NotificationLog,
  Registration,
  Role,
  StatusBerkas,
  StatusPendaftaran,
  User,
} from "@prisma/client";

export type {
  Berkas,
  JenisBerkas,
  JenisKelamin,
  KnowledgeBase,
  NotificationLog,
  Registration,
  Role,
  StatusBerkas,
  StatusPendaftaran,
  User,
};

export interface RegistrationWithRelations extends Registration {
  berkas: Berkas[];
  notificationLogs?: NotificationLog[];
}

export interface ActionResult<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface DashboardStats {
  totalPendaftar: number;
  menungguVerifikasi: number;
  perluPerbaikan: number;
  diterima: number;
  ditolak: number;
}
