"use client";

import { useState, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Bot, MessageSquare, Send, X } from "lucide-react";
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
    <div className="fixed right-5 bottom-5 z-50 print:hidden">
      {isOpen ? (
        <div className="flex h-[480px] w-[350px] flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-blue-900 bg-blue-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-blue-700 bg-blue-800">
                <Bot className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold">Layanan Informasi SPMB</p>
                <p className="text-[11px] text-blue-100">
                  SD My Dolphin Christian School
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-blue-100 transition hover:bg-blue-800 hover:text-white"
              aria-label="Tutup asisten informasi"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-slate-600">
                <p className="mb-1 font-semibold text-blue-900">
                  Selamat datang di Portal SPMB
                </p>
                <p className="leading-relaxed">
                  Silakan tanyakan informasi seputar persyaratan berkas, jadwal
                  pendaftaran, biaya sekolah, atau cara cek status dengan Kode
                  Pendaftaran dan PIN.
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
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-blue-700 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {textContent}
                  </div>
                </div>
              );
            })}

            {isLoading ? (
              <div className="flex justify-start">
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  Menyiapkan jawaban...
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                Gagal terhubung ke layanan informasi AI. Pastikan konfigurasi
                Gemini API tersedia.
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tulis pertanyaan SPMB..."
              className="border-slate-200 focus-visible:ring-blue-700"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !inputValue.trim()}
              className="shrink-0 bg-blue-700 text-white hover:bg-blue-800"
              aria-label="Kirim pertanyaan"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          </form>
        </div>
      ) : (
        <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-11 items-center gap-2 rounded-lg border border-blue-900 bg-blue-900 px-4 text-white shadow-sm transition hover:bg-blue-800"
        >
          <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
          <span className="text-sm font-medium">Tanya AI SPMB</span>
        </Button>
      )}
    </div>
  );
}
