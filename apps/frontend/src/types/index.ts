import type { AuthenticatedStaffUser, StaffRole } from "@spmb/shared";

export type SafeUser = AuthenticatedStaffUser;
export type Role = StaffRole;

export interface ActionResult<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
