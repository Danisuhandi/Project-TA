import { randomInt } from "node:crypto";
import { Hono } from "hono";
import { prisma, type DocumentKey } from "@spmb/db";
import {
  hasValidFileSignature,
  registrationPayloadSchema,
  UPLOAD_FIELD_KEYS,
  UPLOAD_FIELD_RULES,
  uploadedObjectRefSchema,
  validateUploadFile,
  type UploadedObjectRef,
  type UploadFieldKey,
} from "@spmb/shared";
import { deleteSpmbFile, spmbFileExists, uploadSpmbFile } from "@spmb/storage";
import { serializeRegistrationWithSignedUrls } from "../lib/registration-serializer";
import {
  getSiteSettings,
  isRegistrationAcceptingSubmissions,
} from "../lib/site-settings";

function matchesVerificationFactor(
  record: { tanggalLahir: string; noHpWhatsapp: string },
  verifyParam: string
): boolean {
  const trimmed = verifyParam.trim();
  if (!trimmed) return false;

  // Match exact birth date (YYYY-MM-DD)
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return record.tanggalLahir === trimmed;
  }

  // Match last 4 digits of registered WhatsApp number
  const verifyDigits = trimmed.replace(/\D/g, "");
  const phoneDigits = record.noHpWhatsapp.replace(/\D/g, "");
  if (verifyDigits.length === 4 && phoneDigits.length >= 4) {
    return phoneDigits.endsWith(verifyDigits);
  }

  return false;
}

export const registrationRoutes = new Hono();

async function generateUniqueRegistrationNumber(
  academicYear: string
): Promise<string> {
  const yearMatch = academicYear.match(/\d{4}/);
  const yearPrefix = yearMatch?.[0] ?? String(new Date().getFullYear());
  for (let attempt = 0; attempt < 10; attempt++) {
    const candidate = `SPMB-${yearPrefix}-${randomInt(10000, 99999)}`;
    const existing = await prisma.registration.findUnique({
      where: { registrationNumber: candidate },
      select: { id: true },
    });
    if (!existing) return candidate;
  }
  return `SPMB-${yearPrefix}-${Date.now().toString().slice(-6)}`;
}

registrationRoutes.get("/stats", async (c) => {
  try {
    const totalRegistrations = await prisma.registration.count();
    return c.json({ totalRegistrations });
  } catch (error) {
    console.error("Failed to load registration stats:", error);
    return c.json({ error: "Gagal mengambil statistik pendaftaran." }, 500);
  }
});

registrationRoutes.get("/", async (c) => {
  try {
    const settings = await getSiteSettings();
    if (!settings.statusCheckOpen) {
      return c.json(
        {
          error:
            "Layanan Cek Status SPMB sedang dinonaktifkan sementara oleh panitia.",
        },
        403
      );
    }

    const rawQuery = c.req.query("q")?.trim() ?? "";
    const verifyParam = c.req.query("verify")?.trim() ?? "";
    if (!rawQuery || rawQuery.length < 3) {
      return c.json(
        {
          error:
            "Masukkan minimal 3 karakter (No. Registrasi, Nama Lengkap, atau No. WhatsApp).",
        },
        400
      );
    }

    if (!verifyParam) {
      return c.json(
        {
          error:
            "Masukkan 4 digit terakhir nomor WhatsApp atau Tanggal Lahir (YYYY-MM-DD) untuk verifikasi.",
        },
        400
      );
    }

    const isValidVerifyFormat =
      /^\d{4}-\d{2}-\d{2}$/.test(verifyParam) ||
      verifyParam.replace(/\D/g, "").length === 4;
    if (!isValidVerifyFormat) {
      return c.json(
        {
          error:
            "Format verifikasi tidak valid. Gunakan 4 digit terakhir nomor WhatsApp atau Tanggal Lahir.",
        },
        400
      );
    }

    const exact = await prisma.registration.findFirst({
      where: {
        registrationNumber: { equals: rawQuery, mode: "insensitive" },
      },
      include: { documents: true },
    });

    if (exact) {
      if (!matchesVerificationFactor(exact, verifyParam)) {
        return c.json({ registration: null }, 404);
      }
      return c.json({
        registration: await serializeRegistrationWithSignedUrls(exact),
      });
    }

    const digitsOnly = rawQuery.replace(/\D/g, "");
    const orFilters: Array<Record<string, unknown>> = [];

    if (rawQuery.length >= 6) {
      orFilters.push({
        registrationNumber: { contains: rawQuery, mode: "insensitive" },
      });
    }
    if (rawQuery.length >= 4) {
      orFilters.push({
        namaLengkap: { contains: rawQuery, mode: "insensitive" },
      });
    }
    if (digitsOnly.length >= 8) {
      orFilters.push({ noHpWhatsapp: { contains: digitsOnly } });
    }

    if (orFilters.length === 0) {
      return c.json({ registration: null }, 404);
    }

    const candidates = await prisma.registration.findMany({
      where: { OR: orFilters },
      include: { documents: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    const matched = candidates.find((rec) =>
      matchesVerificationFactor(rec, verifyParam)
    );

    if (!matched) {
      return c.json({ registration: null }, 404);
    }

    return c.json({
      registration: await serializeRegistrationWithSignedUrls(matched),
    });
  } catch (error) {
    console.error("Failed to query SPMB registrations:", error);
    return c.json(
      { error: "Gagal mengambil data pendaftaran dari database." },
      500
    );
  }
});

registrationRoutes.post("/", async (c) => {
  const newlyUploadedKeys: string[] = [];

  try {
    const settings = await getSiteSettings();
    const admissionState = isRegistrationAcceptingSubmissions(settings);
    if (!admissionState.open) {
      return c.json(
        { error: admissionState.reason ?? settings.registrationClosedMessage },
        403
      );
    }

    const contentTypeHeader = c.req.header("content-type") ?? "";
    let rawPayload: unknown;
    const filesToUpload: Partial<Record<UploadFieldKey, File>> = {};
    let preUploadedObjects: Partial<Record<UploadFieldKey, UploadedObjectRef>> =
      {};

    if (contentTypeHeader.includes("multipart/form-data")) {
      const formData = await c.req.formData();
      const payloadEntry = formData.get("payload");
      if (typeof payloadEntry !== "string") {
        return c.json({ error: "Data formulir (payload) tidak ditemukan." }, 400);
      }

      try {
        rawPayload = JSON.parse(payloadEntry);
      } catch {
        return c.json({ error: "Format JSON formulir tidak valid." }, 400);
      }

      const uploadedMetaEntry = formData.get("uploadedObjects");
      if (typeof uploadedMetaEntry === "string" && uploadedMetaEntry.trim()) {
        try {
          preUploadedObjects = JSON.parse(uploadedMetaEntry);
        } catch {
          return c.json({ error: "Format metadata berkas tidak valid." }, 400);
        }
      }

      for (const key of UPLOAD_FIELD_KEYS) {
        const entry = formData.get(key);
        if (entry instanceof File && entry.size > 0) {
          filesToUpload[key] = entry;
        }
      }
    } else {
      const body = (await c.req.json()) as {
        payload?: unknown;
        uploadedObjects?: typeof preUploadedObjects;
      };
      rawPayload = body.payload ?? body;
      preUploadedObjects = body.uploadedObjects ?? {};
    }

    const parsed = registrationPayloadSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return c.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Data formulir tidak lengkap.",
          issues: parsed.error.issues,
        },
        400
      );
    }

    // Validasi ukuran, tipe, dan signature biner seluruh file SEBELUM upload ke S3
    const validatedBuffers: Partial<Record<UploadFieldKey, Buffer>> = {};

    for (const key of UPLOAD_FIELD_KEYS) {
      const rule = UPLOAD_FIELD_RULES[key];
      const file = filesToUpload[key];
      const existingRef = preUploadedObjects[key];

      if (file) {
        const err = validateUploadFile(key, { type: file.type, size: file.size });
        if (err) return c.json({ error: err }, 400);

        const buffer = Buffer.from(await file.arrayBuffer());
        if (!hasValidFileSignature(buffer, file.type)) {
          return c.json(
            {
              error: `Isi file ${rule.label} tidak sesuai format yang diizinkan (file korup atau tidak valid).`,
            },
            400
          );
        }
        validatedBuffers[key] = buffer;
      } else if (existingRef) {
        const refCheck = uploadedObjectRefSchema.safeParse(existingRef);
        if (
          !refCheck.success ||
          !refCheck.data.objectKey.startsWith(`spmb/${key}/`)
        ) {
          return c.json(
            { error: `Metadata berkas ${rule.label} tidak valid.` },
            400
          );
        }
      } else if (rule.required) {
        return c.json({ error: `${rule.label} wajib diunggah.` }, 400);
      }
    }

    const documentCreates: Array<{
      docKey: DocumentKey;
      objectKey: string;
      fileName: string;
      contentType: string;
      fileSize: number;
    }> = [];

    for (const key of UPLOAD_FIELD_KEYS) {
      const rule = UPLOAD_FIELD_RULES[key];
      const file = filesToUpload[key];
      const validatedBuffer = validatedBuffers[key];
      const existingRef = preUploadedObjects[key];

      if (file && validatedBuffer) {
        const uploaded = await uploadSpmbFile({
          fieldKey: key,
          fileName: file.name,
          contentType: file.type,
          body: validatedBuffer,
        });
        newlyUploadedKeys.push(uploaded.objectKey);
        documentCreates.push({
          docKey: rule.prismaKey,
          objectKey: uploaded.objectKey,
          fileName: uploaded.fileName,
          contentType: uploaded.contentType,
          fileSize: uploaded.fileSize,
        });
      } else if (existingRef) {
        const [exists, alreadyLinked] = await Promise.all([
          spmbFileExists(existingRef.objectKey),
          prisma.registrationDocument.findFirst({
            where: { objectKey: existingRef.objectKey },
            select: { id: true },
          }),
        ]);
        if (!exists) {
          return c.json(
            { error: `Berkas ${rule.label} tidak ditemukan di penyimpanan.` },
            400
          );
        }
        if (alreadyLinked) {
          return c.json(
            { error: `Berkas ${rule.label} sudah digunakan pendaftaran lain.` },
            409
          );
        }
        documentCreates.push({
          docKey: rule.prismaKey,
          objectKey: existingRef.objectKey,
          fileName: existingRef.fileName,
          contentType: existingRef.contentType,
          fileSize: existingRef.fileSize,
        });
      }
    }

    const registrationNumber = await generateUniqueRegistrationNumber(
      settings.academicYear
    );
    const data = parsed.data;

    const created = await prisma.registration.create({
      data: {
        registrationNumber,
        jenisPendaftaran: data.jenisPendaftaran,
        namaLengkap: data.namaLengkap,
        namaPanggilan: data.namaPanggilan,
        jenisKelamin: data.jenisKelamin,
        tempatLahir: data.tempatLahir,
        tanggalLahir: data.tanggalLahir,
        golonganDarah: data.golonganDarah || "Belum Diketahui",
        agama: data.agama,
        alamatSiswa: data.alamatSiswa,
        teleponSiswa: data.teleponSiswa || null,
        sekolahAsal: data.sekolahAsal,
        alamatSekolahAsal: data.alamatSekolahAsal,
        programMinat: data.programMinat,
        namaAyah: data.namaAyah,
        tempatLahirAyah: data.tempatLahirAyah || null,
        tanggalLahirAyah: data.tanggalLahirAyah || null,
        pendidikanAyah: data.pendidikanAyah || null,
        pekerjaanAyah: data.pekerjaanAyah,
        kantorAyah: data.kantorAyah || null,
        namaIbu: data.namaIbu,
        tempatLahirIbu: data.tempatLahirIbu || null,
        tanggalLahirIbu: data.tanggalLahirIbu || null,
        pendidikanIbu: data.pendidikanIbu || null,
        pekerjaanIbu: data.pekerjaanIbu,
        kantorIbu: data.kantorIbu || null,
        alamatOrangTua: data.alamatOrangTua,
        noHpWhatsapp: data.noHpWhatsapp,
        teleponRumah: data.teleponRumah || null,
        emailOrangTua: data.emailOrangTua || null,
        documents: { create: documentCreates },
      },
      include: { documents: true },
    });

    const serialized = await serializeRegistrationWithSignedUrls(created);
    return c.json({ registration: serialized }, 201);
  } catch (error) {
    if (newlyUploadedKeys.length > 0) {
      await Promise.allSettled(
        newlyUploadedKeys.map((key) => deleteSpmbFile(key))
      );
    }
    console.error("Failed to submit SPMB registration:", error);
    return c.json(
      { error: "Terjadi kesalahan saat menyimpan pendaftaran SPMB." },
      500
    );
  }
});
