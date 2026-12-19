"use client";

import { Bot } from "lucide-react";

export function ChatbotFloatingButton() {
  return (
    <div className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-7 sm:bottom-7">
      {/* Label Tooltip Halus saat Hover (Desktop) */}
      <span className="pointer-events-none hidden translate-x-2 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 opacity-0 shadow-md transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
        <span>Asisten AI SPMB</span>
      </span>

      {/* Tombol Ikon Bulat Utama */}
      <button
        type="button"
        aria-label="Asisten AI SPMB SD My Dolphin"
        className="relative flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#1D3780] to-[#132559] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-6px_rgba(16,31,77,0.45)] transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
      >
        <Bot className="h-5.5 w-5.5 text-white" strokeWidth={1.75} />
        <span className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
      </button>
    </div>
  );
}
