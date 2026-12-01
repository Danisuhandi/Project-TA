import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { prisma } from "@/lib/prisma";
import { buildChatbotSystemPrompt, GEMINI_CHAT_MODEL } from "@/lib/gemini";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages?: UIMessage[] };
    const messages = body.messages ?? [];

    let knowledgeList = [] as Awaited<
      ReturnType<typeof prisma.knowledgeBase.findMany>
    >;

    try {
      knowledgeList = await prisma.knowledgeBase.findMany({
        where: { isActive: true },
        orderBy: { updatedAt: "desc" },
      });
    } catch {
      knowledgeList = [];
    }

    const systemPrompt = buildChatbotSystemPrompt(knowledgeList);
    const modelMessages = await convertToModelMessages(messages);

    const result = streamText({
      model: GEMINI_CHAT_MODEL,
      system: systemPrompt,
      messages: modelMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("[API /api/chat] Error:", error);
    return Response.json(
      { error: "Terjadi kesalahan saat memproses permintaan chatbot." },
      { status: 500 }
    );
  }
}
