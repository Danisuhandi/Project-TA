import { Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import {
  deleteKnowledgeAction,
  toggleKnowledgeAction,
} from "@/actions/chatbot";
import { KnowledgeForm } from "@/components/admin/KnowledgeForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AdminChatbotPage() {
  let knowledgeList: Awaited<
    ReturnType<typeof prisma.chatbotKnowledge.findMany>
  > = [];

  try {
    knowledgeList = await prisma.chatbotKnowledge.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    knowledgeList = [];
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">
          Manajemen Basis Pengetahuan Chatbot AI
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola informasi resmi sekolah yang digunakan oleh Gemini AI saat
          menjawab pertanyaan calon wali murid.
        </p>
      </div>

      <KnowledgeForm />

      <div className="space-y-3">
        {knowledgeList.length === 0 ? (
          <div className="rounded-2xl border border-sky-100 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada data basis pengetahuan chatbot.
          </div>
        ) : (
          knowledgeList.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-xs"
            >
              <div className="max-w-2xl space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge className="bg-sky-100 text-blue-700 hover:bg-sky-100">
                    {item.kategori}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      item.isActive
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-100 text-slate-600"
                    }
                  >
                    {item.isActive ? "Aktif" : "Nonaktif"}
                  </Badge>
                </div>
                <h3 className="font-semibold text-slate-900">{item.judul}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.konten}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <form
                  action={async () => {
                    "use server";
                    await toggleKnowledgeAction(item.id, !item.isActive);
                  }}
                >
                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    className="border-sky-200 text-blue-700 hover:bg-sky-50"
                  >
                    {item.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </Button>
                </form>

                <form
                  action={async () => {
                    "use server";
                    await deleteKnowledgeAction(item.id);
                  }}
                >
                  <Button
                    type="submit"
                    variant="ghost"
                    size="sm"
                    className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
