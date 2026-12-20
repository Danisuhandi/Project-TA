"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  AlertCircle,
  Bot,
  RotateCcw,
  Send,
  Square,
  X,
} from "lucide-react";
import { CHATBOT_QUICK_QUESTIONS } from "@/lib/chatbot-context";

interface ChatbotPanelProps {
  onClose: () => void;
}

export function ChatbotPanel({ onClose }: ChatbotPanelProps) {
  const [input, setInput] = useState("");
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const { messages, sendMessage, status, stop, error, setMessages, clearError } =
    useChat({ transport });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSendText = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isBusy) return;
    if (error) clearError();
    void sendMessage({ text: trimmed });
    setInput("");
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSendText(input);
  };

  const handleReset = () => {
    if (isBusy) stop();
    if (error) clearError();
    setMessages([]);
    setInput("");
  };

  return (
    <div
      role="dialog"
      aria-label="Asisten AI SPMB SD My Dolphin"
      className="animate-fade-soft fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,560px)] flex-col overflow-hidden rounded-2xl bg-[#F5F7FB] shadow-[0_24px_60px_-15px_rgba(0,38,110,0.4)] ring-1 ring-slate-200/80 sm:inset-x-auto sm:right-7 sm:bottom-24 sm:h-[540px] sm:w-[390px]"
    >
      {/* Header Royal Blue Konsisten dengan Hero */}
      <div className="flex items-center justify-between gap-3 bg-[#003696] px-4 py-3.5 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <Bot className="h-5 w-5 text-white" strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-bold text-white">
              Asisten AI SPMB
            </p>
            <p className="mt-0.5 truncate text-[11px] text-sky-100/90">
              Khusus Info SPMB My Dolphin
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {messages.length > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              title="Mulai percakapan baru"
              aria-label="Mulai percakapan baru"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-sky-100 transition hover:bg-white/15 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
            </button>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup asisten chat"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-sky-100 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4.5 w-4.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Area Pesan */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="space-y-3.5">
            <div className="rounded-2xl rounded-tl-sm bg-white p-4 text-xs leading-relaxed text-slate-700 shadow-xs sm:text-[13px]">
              <p className="font-bold text-[#003696]">
                Halo! Selamat datang di Portal SPMB SD My Dolphin Christian
                School.
              </p>
              <p className="mt-1.5 text-slate-600">
                Silakan tanyakan seputar pendaftaran murid baru (PG, TK, SD),
                biaya, syarat berkas, alur daftar online, atau info sekolah.
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="px-1 text-[11px] font-semibold text-slate-500">
                Pertanyaan populer:
              </p>
              <div className="flex flex-col gap-1.5">
                {CHATBOT_QUICK_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => handleSendText(question)}
                    className="cursor-pointer rounded-xl bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 shadow-xs transition hover:bg-blue-50 hover:text-[#003696]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((message) => {
            const isUser = message.role === "user";
            const textContent = message.parts
              .filter(
                (part): part is { type: "text"; text: string } =>
                  part.type === "text"
              )
              .map((part) => part.text)
              .join("");

            if (!textContent) return null;

            return (
              <div
                key={message.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px] ${
                    isUser
                      ? "rounded-tr-sm bg-[#003696] text-white"
                      : "rounded-tl-sm bg-white text-slate-700 shadow-xs"
                  }`}
                >
                  {textContent}
                </div>
              </div>
            );
          })
        )}

        {status === "submitted" ? (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-xs">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#003696] [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#003696] [animation-delay:-0.1s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#003696]" />
            </div>
          </div>
        ) : null}

        {error ? (
          <div className="flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            <span>
              Maaf, pesan gagal diproses. Silakan coba lagi atau hubungi
              WhatsApp 0812-7249-733 (Ms. Dea).
            </span>
          </div>
        ) : null}

        <div ref={scrollEndRef} />
      </div>

      {/* Input Pertanyaan */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-200/80 bg-white p-3"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          maxLength={500}
          disabled={isBusy}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Tanya seputar SPMB My Dolphin..."
          aria-label="Ketik pertanyaan seputar SPMB"
          className="h-10 flex-1 rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-[#003696]/25 focus:outline-none disabled:opacity-60"
        />

        {isBusy ? (
          <button
            type="button"
            onClick={() => stop()}
            aria-label="Hentikan jawaban"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-rose-600 text-white transition hover:bg-rose-700 active:scale-95"
          >
            <Square className="h-4 w-4 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Kirim pertanyaan"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#003696] text-white transition hover:bg-[#002875] active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Send className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </form>
    </div>
  );
}
