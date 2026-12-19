import type { Metadata } from "next";
import { AkademikContentSection } from "@/components/akademik/AkademikContentSection";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Kalender Akademik | SD My Dolphin Christian School",
  description:
    "Dokumen resmi Kalender Akademik SD Swasta My Dolphin Christian School Tahun Ajaran 2026/2027.",
};

export default function AkademikPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <AkademikContentSection />
      </main>
      <Footer />
      <ChatbotFloatingButton />
    </div>
  );
}
