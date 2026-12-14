import type { Metadata } from "next";
import { CekStatusSection } from "@/components/cek-status/CekStatusSection";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Cek Status Pendaftaran & Berkas | SD My Dolphin Christian School",
  description:
    "Lacak status pendaftaran SPMB dan verifikasi berkas calon siswa SD Swasta My Dolphin Christian School secara real-time.",
};

export default function CekStatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <div className="sticky top-0 z-40 print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        <CekStatusSection />
      </main>
      <div className="print:hidden">
        <Footer />
        <ChatbotFloatingButton />
      </div>
    </div>
  );
}
