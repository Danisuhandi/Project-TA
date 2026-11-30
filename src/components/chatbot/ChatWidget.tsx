"use client";

import { useState, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;
    setInputValue("");
    await sendMessage({ text: trimmed });
  };

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {isOpen ? (
        <div className="flex h-[480px] w-[350px] flex-col overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-2xl sm:w-[380px]">
          <div className="flex items-center justify-between bg-blue-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Asisten AI SPMB</p>
                <p className="text-[11px] text-sky-100">
                  SD My Dolphin Christian School
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-sky-100 transition hover:bg-white/15 hover:text-white"
              aria-label="Tutup chatbot"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-sky-50/60 p-4">
            {messages.length === 0 ? (
              <div className="rounded-xl border border-sky-100 bg-white p-3.5 text-sm text-slate-600 shadow-xs">
                <div className="mb-1 flex items-center gap-1.5 font-semibold text-blue-600">
                  <Sparkles className="h-4 w-4" />
                  <span>Halo Bapak/Ibu!</span>
                </div>
                <p>
                  Ada yang bisa saya bantu seputar pendaftaran siswa baru, syarat
                  berkas, jadwal seleksi, atau biaya pendidikan di SD My Dolphin
                  Christian School?
                </p>
              </div>
            ) : null}

            {messages.map((message) => {
              const isUser = message.role === "user";
              const textContent = message.parts
                .filter((part) => part.type === "text")
                .map((part) => part.text)
                .join("");

              return (
                <div
                  key={message.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "rounded-br-sm bg-blue-600 text-white"
                        : "rounded-bl-sm border border-sky-100 bg-white text-slate-700 shadow-xs"
                    }`}
                  >
                    {textContent}
                  </div>
                </div>
              );
            })}

            {isLoading ? (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-sky-100 bg-white px-3.5 py-2 text-xs text-blue-600">
                  Asisten AI sedang mengetik...
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                Gagal terhubung ke layanan AI. Pastikan API key Gemini telah
                dikonfigurasi.
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-sky-100 bg-white p-3"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tanyakan info SPMB..."
              className="border-sky-200 focus-visible:ring-blue-600"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !inputValue.trim()}
              className="shrink-0 bg-blue-600 text-white hover:bg-blue-700"
              aria-label="Kirim pesan"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      ) : (
        <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-14 items-center gap-2 rounded-full bg-blue-600 px-5 text-white shadow-lg transition hover:bg-blue-700"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="font-semibold">Tanya AI SPMB</span>
        </Button>
      )}
    </div>
  );
}
