import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://postgres:password@localhost:5432/spmb_my_dolphin?schema=public";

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
