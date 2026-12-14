import type { Metadata } from "next";
import { AlurSyaratSection } from "@/components/alur-syarat/AlurSyaratSection";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Alur & Syarat SPMB | SD My Dolphin Christian School",
  description:
    "Panduan alur pendaftaran, syarat usia, berkas wajib, dan jadwal SPMB SD Swasta My Dolphin Christian School Tahun Ajaran 2026/2027.",
};

export default function AlurSyaratPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <AlurSyaratSection />
      </main>
      <Footer />
      <ChatbotFloatingButton />
    </div>
  );
}
