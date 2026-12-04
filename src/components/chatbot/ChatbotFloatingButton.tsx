"use client";

import { Bot } from "lucide-react";

export function ChatbotFloatingButton() {
  return (
    <div className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-7 sm:bottom-7">
      {/* Label Tooltip Halus saat Hover (Desktop) */}
      <span className="pointer-events-none hidden translate-x-2 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span>Asisten AI SPMB</span>
      </span>

      {/* Tombol Ikon Bulat Utama */}
      <button
        type="button"
        aria-label="Asisten AI SPMB SD My Dolphin"
        className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#1B3180] via-blue-700 to-[#14235C] text-white shadow-xl shadow-blue-950/25 ring-4 ring-blue-700/15 transition-all duration-300 hover:scale-105 hover:ring-blue-700/25 active:scale-95"
      >
        <Bot className="h-6 w-6 text-white" strokeWidth={1.75} />
        <span className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
      </button>

      {/* // Template jendela percakapan Chatbot AI akan dipasang di sini pada tahap berikutnya */}
    </div>
  );
}
