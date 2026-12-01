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
      name: "Staf Tata Usaha SPMB",
      role: "ADMIN",
    },
    create: {
      name: "Staf Tata Usaha SPMB",
      email: "admin@sdmydolphin.sch.id",
      password: adminPassword,
      noWhatsapp: "081200000001",
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "kepsek@sdmydolphin.sch.id" },
    update: {
      name: "Kepala Sekolah SD My Dolphin",
      role: "KEPALA_SEKOLAH",
    },
    create: {
      name: "Kepala Sekolah SD My Dolphin",
      email: "kepsek@sdmydolphin.sch.id",
      password: kepsekPassword,
      noWhatsapp: "081200000002",
      role: "KEPALA_SEKOLAH",
    },
  });

  const existingKnowledge = await prisma.knowledgeBase.count();
  if (existingKnowledge === 0) {
    await prisma.knowledgeBase.createMany({
      data: [
        {
          judul: "Persyaratan Berkas Pendaftaran",
          kategori: "Persyaratan",
          konten:
            "Calon siswa kelas 1 SD minimal berusia 6 tahun per 1 Juli tahun ajaran berjalan. Berkas wajib yang diunggah saat pendaftaran: Akta Kelahiran, Kartu Keluarga (KK), KTP Orang Tua, dan Pas Foto berwarna 3x4 (format JPG/PNG/PDF maksimal 4MB). Surat Keterangan TK/PAUD bersifat opsional.",
          isActive: true,
        },
        {
          judul: "Alur Pendaftaran Online SPMB",
          kategori: "Umum",
          konten:
            "Orang tua tidak perlu membuat akun. 1) Buka halaman utama portal SPMB dan isi Tab Formulir Pendaftaran Baru beserta unggah 4 berkas wajib. 2) Setelah dikirim, sistem memberikan Kode Pendaftaran dan PIN 6 Digit yang juga dikirim ke WhatsApp orang tua. 3) Tata Usaha memverifikasi data dan berkas. 4) Gunakan Tab Cek Status & Revisi Berkas dengan Kode Pendaftaran dan PIN untuk memantau status atau mengunggah ulang berkas berstatus REVISI.",
          isActive: true,
        },
        {
          judul: "Jadwal Pendaftaran Tahun Ajaran 2027/2028",
          kategori: "Jadwal",
          konten:
            "Gelombang I dibuka bulan Oktober - Desember. Gelombang II dibuka bulan Januari - Maret. Observasi kesiapan belajar dan wawancara orang tua dijadwalkan oleh Tata Usaha setelah seluruh berkas dinyatakan VALID.",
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
