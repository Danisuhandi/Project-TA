import { Hono } from "hono";
import { prisma } from "@spmb/db";
import { serializeAcademicDocument } from "../lib/academic-serializer";

export const academicDocumentRoutes = new Hono();

academicDocumentRoutes.get("/", async (c) => {
  try {
    const docs = await prisma.academicDocument.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    const items = await Promise.all(docs.map(serializeAcademicDocument));
    return c.json({ items });
  } catch (error) {
    console.error("Failed to fetch public academic documents:", error);
    return c.json({ error: "Gagal memuat dokumen akademik." }, 500);
  }
});
