import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

loadEnv({ path: path.join(repoRoot, ".env.local") });
loadEnv({ path: path.join(repoRoot, ".env") });

const connectionString =
  process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL_UNPOOLED or DATABASE_URL must be set in .env.local or .env before seeding."
  );
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const kepsekPassword = await bcrypt.hash("kepsek123", 10);

  await prisma.user.upsert({
    where: { email: "admin@sdmydolphin.sch.id" },
    update: {
      name: "Staf Tata Usaha",
      password: adminPassword,
      role: "ADMIN",
    },
    create: {
      name: "Staf Tata Usaha",
      email: "admin@sdmydolphin.sch.id",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "kepsek@sdmydolphin.sch.id" },
    update: {
      name: "Kepala SD My Dolphin",
      password: kepsekPassword,
      role: "KEPALA_SEKOLAH",
    },
    create: {
      name: "Kepala SD My Dolphin",
      email: "kepsek@sdmydolphin.sch.id",
      password: kepsekPassword,
      role: "KEPALA_SEKOLAH",
    },
  });

  console.log("Seed akun staf internal SPMB SD My Dolphin Christian School selesai.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
