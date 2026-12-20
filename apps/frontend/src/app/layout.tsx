import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SPMB SD My Dolphin Christian School | Bandar Lampung",
  description:
    "Sistem Penerimaan Murid Baru (SPMB) Resmi SD My Dolphin Christian School Bandar Lampung dengan verifikasi dokumen terpadu dan notifikasi WhatsApp.",
  icons: {
    icon: [
      {
        url: MEDIA_ASSETS.brand.logo,
        type: "image/png",
      },
    ],
    shortcut: MEDIA_ASSETS.brand.logo,
    apple: MEDIA_ASSETS.brand.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#F5F7FB] text-slate-900">
        {children}
      </body>
    </html>
  );
}
