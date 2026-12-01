import type { Role, User } from "@prisma/client";

export type { Role, User };

export interface ActionResult<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}
