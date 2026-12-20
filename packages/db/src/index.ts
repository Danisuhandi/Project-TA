import { Pool } from "pg";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { attachDatabasePool } from "@vercel/functions";
import { parseEnv } from "@neon/env";
import neonConfig from "../../../neon";

export type {
  AcademicDocument,
  DocumentKey,
  DocumentVerificationStatus,
  Prisma,
  Registration,
  RegistrationDocument,
  RegistrationStatus,
  Role,
  User,
} from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pgPool: Pool | undefined;
};

function createPrismaClient(): PrismaClient {
  const { postgres } = parseEnv(neonConfig, ["DATABASE_URL"]);
  const pool =
    globalForPrisma.pgPool ??
    new Pool({
      connectionString: postgres.databaseUrl,
    });

  // Vercel Fluid compute best practice for Neon + node-postgres
  attachDatabasePool(pool);

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.pgPool = pool;
  }

  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export function getPrisma(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrisma();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
