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
  const superadminPassword = await bcrypt.hash("superadmin123", 10);

  // Hapus akun lama di luar 1 Admin + 1 Superadmin
  await prisma.user.deleteMany({
    where: {
      email: {
        notIn: ["admin@sdmydolphin.sch.id", "superadmin@sdmydolphin.sch.id"],
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "superadmin@sdmydolphin.sch.id" },
    update: {
      name: "Superadmin SPMB",
      password: superadminPassword,
      role: "SUPERADMIN",
      isActive: true,
    },
    create: {
      name: "Superadmin SPMB",
      email: "superadmin@sdmydolphin.sch.id",
      password: superadminPassword,
      role: "SUPERADMIN",
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@sdmydolphin.sch.id" },
    update: {
      name: "Admin Tata Usaha",
      password: adminPassword,
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: "Admin Tata Usaha",
      email: "admin@sdmydolphin.sch.id",
      password: adminPassword,
      role: "ADMIN",
      isActive: true,
    },
  });

  const existingDocsCount = await prisma.academicDocument.count();
  if (existingDocsCount === 0) {
    await prisma.academicDocument.createMany({
      data: [
        {
          title: "Kalender Akademik Semester Ganjil & Genap",
          category: "Kalender Akademik",
          academicYear: "TA 2026/2027",
          semester: "Semester I & II",
          pageCountLabel: "1 Halaman",
          isPublished: true,
          sortOrder: 1,
        },
        {
          title: "Kalender Kegiatan Rohani, Budaya 5S & Kokurikuler",
          category: "Kalender Akademik",
          academicYear: "TA 2026/2027",
          semester: "Semester I & II",
          pageCountLabel: "1 Halaman",
          isPublished: true,
          sortOrder: 2,
        },
      ],
    });
  }

  console.log(
    "Seed 1 Superadmin, 1 Admin & dokumen akademik awal SD My Dolphin selesai."
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
