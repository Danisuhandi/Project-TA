import { randomUUID } from "node:crypto";
import { Files } from "files-sdk";
import { neon } from "files-sdk/neon";
import { parseEnv } from "@neon/env";
import neonConfig from "../../../neon";

export const UPLOADS_BUCKET = "uploads";

let cachedFiles: Files | undefined;

function getFilesClient(): Files {
  if (!cachedFiles) {
    parseEnv(neonConfig, [
      "AWS_ACCESS_KEY_ID",
      "AWS_SECRET_ACCESS_KEY",
      "AWS_ENDPOINT_URL_S3",
      "AWS_REGION",
    ]);
    cachedFiles = new Files({
      adapter: neon({ bucket: UPLOADS_BUCKET }),
    });
  }
  return cachedFiles;
}

function sanitizeFileName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_");
  return cleaned.slice(0, 120) || "document";
}

export function buildSpmbObjectKey(
  fieldKey: string,
  originalFileName: string
): string {
  const safeField = fieldKey.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeName = sanitizeFileName(originalFileName);
  return `spmb/${safeField}/${randomUUID()}-${safeName}`;
}

export function buildAcademicObjectKey(originalFileName: string): string {
  const safeName = sanitizeFileName(originalFileName);
  return `academic/${randomUUID()}-${safeName}`;
}

export async function uploadAcademicFile(params: {
  fileName: string;
  contentType: string;
  body: Buffer | Uint8Array;
}): Promise<{
  objectKey: string;
  fileName: string;
  contentType: string;
  fileSize: number;
}> {
  const files = getFilesClient();
  const objectKey = buildAcademicObjectKey(params.fileName);

  await files.upload(objectKey, params.body, {
    contentType: params.contentType,
  });

  return {
    objectKey,
    fileName: params.fileName,
    contentType: params.contentType,
    fileSize: params.body.byteLength,
  };
}

export async function uploadSpmbFile(params: {
  fieldKey: string;
  fileName: string;
  contentType: string;
  body: Buffer | Uint8Array;
}): Promise<{
  objectKey: string;
  fileName: string;
  contentType: string;
  fileSize: number;
}> {
  const files = getFilesClient();
  const objectKey = buildSpmbObjectKey(params.fieldKey, params.fileName);

  await files.upload(objectKey, params.body, {
    contentType: params.contentType,
  });

  return {
    objectKey,
    fileName: params.fileName,
    contentType: params.contentType,
    fileSize: params.body.byteLength,
  };
}

export async function getSpmbFileSignedUrl(
  objectKey: string,
  expiresIn = 3600
): Promise<string> {
  const files = getFilesClient();
  return files.url(objectKey, { expiresIn });
}

export async function spmbFileExists(objectKey: string): Promise<boolean> {
  const files = getFilesClient();
  return files.exists(objectKey);
}

export async function downloadSpmbFile(objectKey: string): Promise<Uint8Array> {
  const files = getFilesClient();
  const file = await files.download(objectKey);
  return new Uint8Array(await file.arrayBuffer());
}

export async function deleteSpmbFile(objectKey: string): Promise<void> {
  const files = getFilesClient();
  await files.delete(objectKey);
}

export async function listSpmbFiles(prefix = "spmb/", limit = 10) {
  const files = getFilesClient();
  return files.list({ prefix, limit });
}
