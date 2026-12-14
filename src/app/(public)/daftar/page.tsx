import type { Metadata } from "next";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { DaftarSPMBSection } from "@/components/daftar/DaftarSPMBSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Daftar SPMB Online | SD My Dolphin Christian School",
  description:
    "Formulir pendaftaran peserta didik baru (SPMB) online SD Swasta My Dolphin Christian School Tahun Ajaran 2026/2027.",
};

export default function DaftarPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <div className="sticky top-0 z-40 print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        <DaftarSPMBSection />
      </main>
      <div className="print:hidden">
        <Footer />
        <ChatbotFloatingButton />
      </div>
    </div>
  );
}
