import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export type StaffRole = "ADMIN";

export interface AuthenticatedStaffUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  isActive?: boolean;
}

export interface RolePermissions {
  canViewRegistrations: boolean;
  canVerifyRegistrations: boolean;
  canExportRegistrations: boolean;
  canManageAcademicDocs: boolean;
  canDeleteRegistrations: boolean;
  canManageSettings: boolean;
}

export const ROLE_PERMISSIONS: Record<StaffRole, RolePermissions> = {
  ADMIN: {
    canViewRegistrations: true,
    canVerifyRegistrations: true,
    canExportRegistrations: true,
    canManageAcademicDocs: true,
    canDeleteRegistrations: true,
    canManageSettings: true,
  },
};
