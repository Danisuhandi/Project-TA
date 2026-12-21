import path from "node:path";
import crypto from "node:crypto";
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

const DEFAULT_ACADEMIC_DOCS = [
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
];

async function main() {
  const adminEmail = "admin@sdmydolphin.sch.id";

  // Pastikan hanya 1 akun Admin yang ada (hapus Superadmin / akun lama)
  await prisma.user.deleteMany({
    where: { email: { not: adminEmail } },
  });

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  const envPassword = process.env.SEED_ADMIN_PASSWORD?.trim();
  if (!existingAdmin) {
    const initialPassword =
      envPassword && envPassword.length >= 10
        ? envPassword
        : crypto.randomBytes(12).toString("base64url");
    const passwordHash = await bcrypt.hash(initialPassword, 12);
    await prisma.user.create({
      data: {
        name: "Admin Tata Usaha",
        email: adminEmail,
        password: passwordHash,
        role: "ADMIN",
        isActive: true,
      },
    });
    console.log(`Akun Admin awal dibuat untuk ${adminEmail}.`);
  } else if (envPassword && envPassword.length >= 10) {
    const passwordHash = await bcrypt.hash(envPassword, 12);
    await prisma.user.update({
      where: { email: adminEmail },
      data: {
        password: passwordHash,
        role: "ADMIN",
        isActive: true,
      },
    });
    console.log(`Kata sandi Admin diperbarui dengan hash bcrypt cost 12.`);
  }

  // Pulihkan dokumen akademik bawaan yang belum ada tanpa menduplikasi
  for (const doc of DEFAULT_ACADEMIC_DOCS) {
    const exists = await prisma.academicDocument.findFirst({
      where: { title: doc.title },
      select: { id: true },
    });
    if (!exists) {
      await prisma.academicDocument.create({ data: doc });
    }
  }

  // Pastikan konfigurasi situs default tersedia
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  console.log(
    "Seed 1 Admin, SiteSettings & pemulihan dokumen akademik SD My Dolphin selesai."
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
