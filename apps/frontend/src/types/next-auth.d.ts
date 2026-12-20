import type { StaffRole } from "@spmb/shared";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    role: StaffRole;
  }

  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: StaffRole;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: StaffRole;
  }
}
