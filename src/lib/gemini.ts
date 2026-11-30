import { google } from "@ai-sdk/google";
import type { ChatbotKnowledge } from "@prisma/client";

export const GEMINI_CHAT_MODEL = google("gemini-2.5-flash");

export function buildChatbotSystemPrompt(knowledgeList: ChatbotKnowledge[]): string {
  const knowledgeText =
    knowledgeList.length > 0
      ? knowledgeList
          .map(
            (item, idx) =>
              `${idx + 1}. [${item.kategori}] ${item.judul}\n${item.konten}`
          )
          .join("\n\n")
      : "Belum ada data pengetahuan khusus yang ditambahkan oleh admin.";

  return `Anda adalah Asisten Virtual Resmi SPMB (Sistem Penerimaan Murid Baru) SD My Dolphin Christian School.
Tugas Anda adalah membantu calon orang tua/wali murid menjawab pertanyaan seputar pendaftaran siswa baru, syarat berkas, jadwal seleksi, biaya pendidikan, dan alur sistem secara ramah, sopan, jelas, dan akurat dalam Bahasa Indonesia.

Gunakan basis pengetahuan sekolah berikut sebagai acuan utama:
${knowledgeText}

Aturan jawaban:
1. Jawablah dengan singkat, terstruktur, dan ramah.
2. Jika pertanyaan berada di luar informasi yang tersedia pada basis pengetahuan, sampaikan dengan jujur dan arahkan wali murid untuk menghubungi panitia SPMB SD My Dolphin Christian School atau memeriksa pengumuman resmi di dashboard.
3. Jangan mengarang nominal biaya atau tanggal jika tidak tercantum di basis pengetahuan.`;
}
