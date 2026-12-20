import type { AcademicDocument } from "@spmb/db";
import type {
  AcademicPreviewMode,
  SerializedAcademicDocument,
} from "@spmb/shared";
import { getSpmbFileSignedUrl } from "@spmb/storage";

function resolvePreviewMode(
  objectKey: string | null,
  contentType: string | null
): AcademicPreviewMode {
  if (!objectKey) return "placeholder";
  if (contentType === "application/pdf") return "pdf";
  if (contentType?.startsWith("image/")) return "image";
  return "pdf";
}

export async function serializeAcademicDocument(
  doc: AcademicDocument
): Promise<SerializedAcademicDocument> {
  let fileUrl: string | null = null;
  if (doc.objectKey) {
    try {
      fileUrl = await getSpmbFileSignedUrl(doc.objectKey, 3600);
    } catch (err) {
      console.error(`Failed to sign academic doc ${doc.id}:`, err);
    }
  }

  return {
    id: doc.id,
    title: doc.title,
    category: doc.category,
    academicYear: doc.academicYear,
    semester: doc.semester,
    pageCountLabel: doc.pageCountLabel,
    previewMode: resolvePreviewMode(doc.objectKey, doc.contentType),
    fileUrl,
    objectKey: doc.objectKey,
    fileName: doc.fileName,
    contentType: doc.contentType,
    fileSize: doc.fileSize,
    isPublished: doc.isPublished,
    sortOrder: doc.sortOrder,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}
