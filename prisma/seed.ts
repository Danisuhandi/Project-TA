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
  const waliPassword = await bcrypt.hash("wali123", 10);

  await prisma.user.upsert({
    where: { email: "admin@mydolphin.sch.id" },
    update: {},
    create: {
      name: "Panitia SPMB My Dolphin",
      email: "admin@mydolphin.sch.id",
      password: adminPassword,
      noWhatsapp: "081200000001",
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "wali@mydolphin.sch.id" },
    update: {},
    create: {
      name: "Budi Santoso (Wali Murid)",
      email: "wali@mydolphin.sch.id",
      password: waliPassword,
      noWhatsapp: "081200000002",
      role: "WALI_MURID",
    },
  });

  const existingKnowledge = await prisma.chatbotKnowledge.count();
  if (existingKnowledge === 0) {
    await prisma.chatbotKnowledge.createMany({
      data: [
        {
          judul: "Persyaratan Berkas Pendaftaran",
          kategori: "Persyaratan",
          konten:
            "Calon siswa kelas 1 SD minimal berusia 6 tahun per 1 Juli tahun ajaran berjalan. Berkas yang wajib diunggah: Akta Kelahiran, Kartu Keluarga, Pas Foto 3x4, KTP Orang Tua, dan Surat Keterangan dari TK/PAUD (jika ada).",
          isActive: true,
        },
        {
          judul: "Alur Pendaftaran Online SPMB",
          kategori: "Umum",
          konten:
            "1) Buat akun wali murid melalui halaman Login/Daftar. 2) Isi biodata calon siswa dan orang tua. 3) Unggah seluruh berkas persyaratan. 4) Ajukan pendaftaran untuk verifikasi panitia. 5) Pantau notifikasi WhatsApp otomatis terkait hasil verifikasi.",
          isActive: true,
        },
        {
          judul: "Jadwal Pendaftaran Tahun Ajaran 2026/2027",
          kategori: "Jadwal",
          konten:
            "Gelombang 1 dibuka bulan Oktober - Desember. Gelombang 2 dibuka bulan Januari - Maret. Observasi kesiapan belajar dan wawancara orang tua dijadwalkan setelah berkas dinyatakan valid oleh panitia.",
          isActive: true,
        },
      ],
    });
  }

  console.log("Seed database SPMB SD My Dolphin Christian School selesai.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
