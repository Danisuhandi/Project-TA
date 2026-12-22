import { Hono } from "hono";
import { prisma } from "@spmb/db";
import {
  createAcademicDocSchema,
  hasValidFileSignature,
  updateAcademicDocSchema,
  validateAcademicFile,
} from "@spmb/shared";
import {
  deleteSpmbFile,
  getSpmbFileSignedUrl,
  uploadAcademicFile,
} from "@spmb/storage";
import { serializeAcademicDocument } from "../lib/academic-serializer";
import { recordAuditLog } from "../lib/site-settings";

export const adminAcademicDocumentRoutes = new Hono();

adminAcademicDocumentRoutes.use("*", async (c, next) => {
  const role = c.req.header("x-staff-role");
  if (role !== "ADMIN") {
    return c.json({ error: "Akses admin diperlukan." }, 401);
  }
  await next();
});

adminAcademicDocumentRoutes.get("/", async (c) => {
  try {
    const docs = await prisma.academicDocument.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    const items = await Promise.all(docs.map(serializeAcademicDocument));
    return c.json({ items });
  } catch (error) {
    console.error("Failed to list admin academic documents:", error);
    return c.json({ error: "Gagal memuat daftar dokumen akademik." }, 500);
  }
});

adminAcademicDocumentRoutes.post("/upload", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return c.json({ error: "File dokumen wajib disertakan." }, 400);
    }

    const validationError = validateAcademicFile({
      type: file.type,
      size: file.size,
    });
    if (validationError) {
      return c.json({ error: validationError }, 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidFileSignature(buffer, file.type)) {
      return c.json(
        {
          error:
            "Isi file tidak cocok dengan format yang dipilih. Pastikan file PDF/gambar valid.",
        },
        400
      );
    }

    const uploaded = await uploadAcademicFile({
      fileName: file.name,
      contentType: file.type,
      body: buffer,
    });

    const signedUrl = await getSpmbFileSignedUrl(uploaded.objectKey, 3600);
    return c.json({ ...uploaded, signedUrl }, 201);
  } catch (error) {
    console.error("Failed to upload academic document:", error);
    return c.json({ error: "Gagal mengunggah dokumen ke penyimpanan." }, 500);
  }
});

adminAcademicDocumentRoutes.delete("/upload", async (c) => {
  try {
    const body = (await c.req.json()) as { objectKey?: unknown };
    if (
      typeof body.objectKey !== "string" ||
      !body.objectKey.startsWith("academic/")
    ) {
      return c.json({ error: "Object key tidak valid." }, 400);
    }

    const linked = await prisma.academicDocument.findFirst({
      where: { objectKey: body.objectKey },
      select: { id: true },
    });
    if (linked) {
      return c.json(
        { error: "Berkas masih terhubung dengan dokumen akademik aktif." },
        409
      );
    }

    await deleteSpmbFile(body.objectKey);
    return c.json({ deleted: true, objectKey: body.objectKey });
  } catch (error) {
    console.error("Failed to clean up academic upload:", error);
    return c.json({ error: "Gagal menghapus berkas sementara." }, 500);
  }
});

adminAcademicDocumentRoutes.post("/", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = createAcademicDocSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: parsed.error.issues[0]?.message ?? "Data dokumen tidak valid." },
        400
      );
    }

    const data = parsed.data;
    const created = await prisma.academicDocument.create({
      data: {
        title: data.title,
        category: data.category,
        academicYear: data.academicYear,
        semester: data.semester,
        pageCountLabel: data.pageCountLabel,
        isPublished: data.isPublished,
        sortOrder: data.sortOrder,
        objectKey: data.objectKey ?? null,
        fileName: data.fileName ?? null,
        contentType: data.contentType ?? null,
        fileSize: data.fileSize ?? null,
      },
    });

    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "CREATE_DOCUMENT",
      target: created.title,
      detail: `${created.category} (${created.academicYear})`,
    });

    const item = await serializeAcademicDocument(created);
    return c.json({ item }, 201);
  } catch (error) {
    console.error("Failed to create academic document:", error);
    return c.json({ error: "Gagal menyimpan dokumen akademik." }, 500);
  }
});

adminAcademicDocumentRoutes.patch("/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const existing = await prisma.academicDocument.findUnique({ where: { id } });
    if (!existing) {
      return c.json({ error: "Dokumen tidak ditemukan." }, 404);
    }

    const body = await c.req.json();
    const parsed = updateAcademicDocSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: parsed.error.issues[0]?.message ?? "Data pembaruan tidak valid." },
        400
      );
    }

    const data = parsed.data;
    const updated = await prisma.academicDocument.update({
      where: { id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.category !== undefined ? { category: data.category } : {}),
        ...(data.academicYear !== undefined
          ? { academicYear: data.academicYear }
          : {}),
        ...(data.semester !== undefined ? { semester: data.semester } : {}),
        ...(data.pageCountLabel !== undefined
          ? { pageCountLabel: data.pageCountLabel }
          : {}),
        ...(data.isPublished !== undefined
          ? { isPublished: data.isPublished }
          : {}),
        ...(data.sortOrder !== undefined ? { sortOrder: data.sortOrder } : {}),
        ...(data.objectKey !== undefined ? { objectKey: data.objectKey } : {}),
        ...(data.fileName !== undefined ? { fileName: data.fileName } : {}),
        ...(data.contentType !== undefined
          ? { contentType: data.contentType }
          : {}),
        ...(data.fileSize !== undefined ? { fileSize: data.fileSize } : {}),
      },
    });

    if (
      data.objectKey !== undefined &&
      existing.objectKey &&
      existing.objectKey !== data.objectKey
    ) {
      await deleteSpmbFile(existing.objectKey).catch((err) => {
        console.warn("Failed to remove old academic file:", err);
      });
    }

    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "UPDATE_DOCUMENT",
      target: updated.title,
      detail: updated.isPublished ? "Status: Tayang" : "Status: Draf",
    });

    const item = await serializeAcademicDocument(updated);
    return c.json({ item });
  } catch (error) {
    console.error("Failed to update academic document:", error);
    return c.json({ error: "Gagal memperbarui dokumen akademik." }, 500);
  }
});

adminAcademicDocumentRoutes.delete("/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const existing = await prisma.academicDocument.findUnique({ where: { id } });
    if (!existing) {
      return c.json({ error: "Dokumen tidak ditemukan." }, 404);
    }

    await prisma.academicDocument.delete({ where: { id } });

    if (existing.objectKey) {
      await deleteSpmbFile(existing.objectKey).catch((err) => {
        console.warn("Failed to delete academic file from storage:", err);
      });
    }

    await recordAuditLog({
      actorEmail: c.req.header("x-staff-email"),
      action: "DELETE_DOCUMENT",
      target: existing.title,
      detail: `${existing.category} (${existing.academicYear})`,
    });

    return c.json({ deleted: true, id });
  } catch (error) {
    console.error("Failed to delete academic document:", error);
    return c.json({ error: "Gagal menghapus dokumen akademik." }, 500);
  }
});
