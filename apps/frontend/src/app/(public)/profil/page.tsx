import { Suspense } from "react";
import type { Metadata } from "next";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProfilContentSection } from "@/components/profil/ProfilContentSection";

export const metadata: Metadata = {
  title: "Profil Sekolah | SPMB SD My Dolphin Christian School",
  description:
    "Profil resmi SD My Dolphin Christian School: Visi & Misi, Struktur Organisasi, Dewan Guru, Identitas Sekolah, dan Fasilitas.",
};

export default function ProfilPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={null}>
          <ProfilContentSection />
        </Suspense>
      </main>
      <Footer />
      <ChatbotFloatingButton />
    </div>
  );
}
