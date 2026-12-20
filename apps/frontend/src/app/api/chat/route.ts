import { NextResponse } from "next/server";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { SPMB_CHATBOT_SYSTEM_PROMPT } from "@/lib/chatbot-context";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const maxDuration = 30;

const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 1000;
const GEMINI_FLASH_MODEL =
  process.env.GEMINI_FLASH_MODEL?.trim() || "gemini-3.5-flash-lite";

function getGeminiApiKey(): string | undefined {
  return (
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GEMINI_API_KEY?.trim() ||
    undefined
  );
}

function getMessageTextLength(message: UIMessage): number {
  if (!Array.isArray(message.parts)) return 0;
  return message.parts.reduce((total, part) => {
    if (part.type === "text" && typeof part.text === "string") {
      return total + part.text.length;
    }
    return total;
  }, 0);
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = checkRateLimit("chat", ip, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak pertanyaan dalam waktu singkat. Silakan tunggu sebentar.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Layanan Asisten AI belum aktif (API Key Gemini belum dikonfigurasi).",
      },
      { status: 503 }
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await req.json()) as { messages?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json(
      { error: "Pesan pertanyaan wajib diisi." },
      { status: 400 }
    );
  }

  const recentMessages = (body.messages as UIMessage[]).slice(
    -MAX_HISTORY_MESSAGES
  );
  const lastMessage = recentMessages[recentMessages.length - 1];

  if (!lastMessage || getMessageTextLength(lastMessage) > MAX_MESSAGE_CHARS) {
    return NextResponse.json(
      {
        error: `Pesan terlalu panjang. Maksimal ${MAX_MESSAGE_CHARS} karakter per pertanyaan.`,
      },
      { status: 400 }
    );
  }

  try {
    const google = createGoogleGenerativeAI({ apiKey });
    const modelMessages = await convertToModelMessages(recentMessages);

    const result = streamText({
      model: google(GEMINI_FLASH_MODEL),
      system: SPMB_CHATBOT_SYSTEM_PROMPT,
      messages: modelMessages,
      temperature: 0.3,
      maxOutputTokens: 600,
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    console.error("SPMB Gemini Flash chatbot error:", error);
    return NextResponse.json(
      {
        error:
          "Asisten AI sedang sibuk. Silakan coba lagi sebentar atau hubungi WhatsApp 0812-7249-733 (Ms. Dea).",
      },
      { status: 500 }
    );
  }
}
