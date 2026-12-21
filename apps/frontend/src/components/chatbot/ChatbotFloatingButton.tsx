"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Bot, X } from "lucide-react";
import { useSiteSettings } from "@/lib/use-site-settings";

const ChatbotPanel = dynamic(
  () => import("./ChatbotPanel").then((m) => m.ChatbotPanel),
  { ssr: false }
);

export function ChatbotFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { settings } = useSiteSettings();

  if (!settings.chatbotEnabled) {
    return null;
  }

  return (
    <>
      {isOpen ? <ChatbotPanel onClose={() => setIsOpen(false)} /> : null}

      <div
        className={`group fixed right-4 bottom-4 z-40 items-center gap-3 sm:right-7 sm:bottom-7 ${
          isOpen ? "hidden sm:flex" : "flex"
        }`}
      >
        {!isOpen ? (
          <span className="pointer-events-none hidden translate-x-2 items-center rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 opacity-0 shadow-md transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
            Asisten AI SPMB
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={
            isOpen
              ? "Tutup Asisten AI SPMB SD My Dolphin"
              : "Buka Asisten AI SPMB SD My Dolphin"
          }
          aria-expanded={isOpen}
          className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#003696] text-white shadow-[0_10px_24px_-6px_rgba(0,54,150,0.45)] transition-transform duration-150 ease-out hover:scale-105 hover:bg-[#002875] active:scale-95 sm:h-13 sm:w-13"
        >
          {isOpen ? (
            <X className="h-5 w-5 text-white" strokeWidth={2} />
          ) : (
            <Bot
              className="h-5 w-5 text-white sm:h-5.5 sm:w-5.5"
              strokeWidth={1.85}
            />
          )}
        </button>
      </div>
    </>
  );
}
