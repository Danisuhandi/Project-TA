import type { Metadata } from "next";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProfilContentSection } from "@/components/profil/ProfilContentSection";

export const metadata: Metadata = {
  title: "Profil Sekolah | SPMB SD My Dolphin Christian School",
  description:
    "Profil resmi SD My Dolphin Christian School: Visi & Misi, Struktur Organisasi, Guru & Staff, Identitas Sekolah, serta Fasilitas pembelajaran.",
};

export default function ProfilPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <ProfilContentSection />
      </main>
      <Footer />
      <ChatbotFloatingButton />
    </div>
  );
}
