import { Hono } from "hono";
import { prisma } from "@spmb/db";
import {
  hasValidFileSignature,
  isUploadFieldKey,
  validateUploadFile,
} from "@spmb/shared";
import {
  deleteSpmbFile,
  getSpmbFileSignedUrl,
  uploadSpmbFile,
} from "@spmb/storage";
import {
  getSiteSettings,
  isRegistrationAcceptingSubmissions,
} from "../lib/site-settings";

export const uploadRoutes = new Hono();

uploadRoutes.post("/", async (c) => {
  try {
    const settings = await getSiteSettings();
    const admissionState = isRegistrationAcceptingSubmissions(settings);
    if (!admissionState.open) {
      return c.json(
        { error: admissionState.reason ?? settings.registrationClosedMessage },
        403
      );
    }

    const formData = await c.req.formData();
    const rawFieldKey = formData.get("fieldKey");
    const file = formData.get("file");

    if (typeof rawFieldKey !== "string" || !isUploadFieldKey(rawFieldKey)) {
      return c.json({ error: "Jenis berkas (fieldKey) tidak valid." }, 400);
    }

    if (!(file instanceof File)) {
      return c.json({ error: "File berkas wajib disertakan." }, 400);
    }

    const validationError = validateUploadFile(rawFieldKey, {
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
            "Isi file tidak sesuai dengan format berkas yang diizinkan (file korup atau tidak valid).",
        },
        400
      );
    }

    const uploaded = await uploadSpmbFile({
      fieldKey: rawFieldKey,
      fileName: file.name,
      contentType: file.type,
      body: buffer,
    });

    const signedUrl = await getSpmbFileSignedUrl(uploaded.objectKey, 3600);

    return c.json(
      {
        ...uploaded,
        fieldKey: rawFieldKey,
        signedUrl,
      },
      201
    );
  } catch (error) {
    console.error("Failed to upload SPMB document to Neon Object Storage:", error);
    return c.json({ error: "Gagal mengunggah berkas ke penyimpanan cloud." }, 500);
  }
});

uploadRoutes.delete("/", async (c) => {
  try {
    const body = (await c.req.json()) as { objectKey?: unknown };
    if (
      typeof body.objectKey !== "string" ||
      !body.objectKey.startsWith("spmb/")
    ) {
      return c.json({ error: "Object key tidak valid." }, 400);
    }

    const linked = await prisma.registrationDocument.findFirst({
      where: { objectKey: body.objectKey },
      select: { id: true },
    });
    if (linked) {
      return c.json(
        { error: "Berkas sudah terhubung dengan pendaftaran aktif." },
        409
      );
    }

    await deleteSpmbFile(body.objectKey);
    return c.json({ deleted: true, objectKey: body.objectKey });
  } catch (error) {
    console.error("Failed to delete SPMB document:", error);
    return c.json({ error: "Gagal menghapus berkas dari penyimpanan." }, 500);
  }
});
