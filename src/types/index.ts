import type {
  Berkas,
  ChatbotKnowledge,
  JenisBerkas,
  JenisKelamin,
  NotifikasiLog,
  Pendaftaran,
  Role,
  StatusBerkas,
  StatusPendaftaran,
  User,
} from "@prisma/client";

export type {
  Berkas,
  ChatbotKnowledge,
  JenisBerkas,
  JenisKelamin,
  NotifikasiLog,
  Pendaftaran,
  Role,
  StatusBerkas,
  StatusPendaftaran,
  User,
};

export interface PendaftaranWithRelations extends Pendaftaran {
  user?: Pick<User, "id" | "name" | "email" | "noWhatsapp">;
  berkas: Berkas[];
  notifikasiLog?: NotifikasiLog[];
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
