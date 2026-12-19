import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export type StaffRole = "ADMIN" | "KEPALA_SEKOLAH";

export interface AuthenticatedStaffUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
}
