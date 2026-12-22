"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { UploadedObjectRef, UploadFieldKey } from "@spmb/shared";
import {
  INITIAL_FORM_DATA,
  INITIAL_UPLOADS,
  MAX_FILE_SIZE_BYTES,
  STORAGE_KEY,
  UPLOAD_FIELDS_META,
} from "./data/daftar-constants";
import {
  buildRegistrationPayload,
  validateDaftarStep,
} from "./daftar-validation";
import type {
  DaftarFormData,
  StepNumber,
  SubmittedRegistration,
  UploadsMap,
} from "./types";

async function cleanupUploadedObjects(keys: string[]): Promise<void> {
  if (keys.length === 0) return;
  await Promise.allSettled(
    keys.map((objectKey) =>
      fetch("/api/uploads", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ objectKey }),
      })
    )
  );
}

export function useDaftarForm(formCardRef: RefObject<HTMLDivElement | null>) {
  const [step, setStep] = useState<StepNumber>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<StepNumber>(1);
  const [formData, setFormData] = useState<DaftarFormData>(INITIAL_FORM_DATA);
  const [uploads, setUploads] = useState<UploadsMap>(INITIAL_UPLOADS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragOverKey, setDragOverKey] = useState<UploadFieldKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedRegistration | null>(null);
  const [copiedRegNumber, setCopiedRegNumber] = useState(false);

  const previewUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = previewUrlsRef.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  const scrollToFormTop = () => {
    if (!formCardRef.current) return;
    const top =
      formCardRef.current.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const clearError = (fieldKey: string) => {
    setErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  };

  const updateField = <K extends keyof DaftarFormData>(
    key: K,
    value: DaftarFormData[K]
  ) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === "alamatSiswa" && prev.samaDenganAlamatSiswa) {
        updated.alamatOrangTua = value as string;
      }
      return updated;
    });
    clearError(key);
  };

  const toggleProgramMinat = (program: string) => {
    setFormData((prev) => ({
      ...prev,
      programMinat: prev.programMinat.includes(program)
        ? prev.programMinat.filter((item) => item !== program)
        : [...prev.programMinat, program],
    }));
  };

  const handleSameAddressToggle = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      samaDenganAlamatSiswa: checked,
      alamatOrangTua: checked ? prev.alamatSiswa : prev.alamatOrangTua,
    }));
    if (checked) clearError("alamatOrangTua");
  };

  const handleManualParentAddressChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      samaDenganAlamatSiswa: false,
      alamatOrangTua: val,
    }));
    clearError("alamatOrangTua");
  };

  const handleFileAssign = (key: UploadFieldKey, file: File | null) => {
    if (!file) return;
    const meta = UPLOAD_FIELDS_META.find((item) => item.key === key);
    if (!meta) return;

    if (!meta.accept.split(",").includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [key]: `Format file tidak didukung. Gunakan ${meta.formatLabel.split(", ")[0]}.`,
      }));
      return;
    }

    if (file.size <= 0) {
      setErrors((prev) => ({
        ...prev,
        [key]: "File tidak boleh kosong.",
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        [key]: "Ukuran file melebihi batas maksimal 2MB.",
      }));
      return;
    }

    let previewUrl: string | undefined;
    if (file.type.startsWith("image/")) {
      previewUrl = URL.createObjectURL(file);
      previewUrlsRef.current.push(previewUrl);
    }

    setUploads((prev) => {
      if (prev[key]?.previewUrl) URL.revokeObjectURL(prev[key].previewUrl);
      return {
        ...prev,
        [key]: {
          name: file.name,
          size: file.size,
          type: file.type,
          file,
          previewUrl,
        },
      };
    });
    clearError(key);
  };

  const handleFileRemove = (key: UploadFieldKey) => {
    setUploads((prev) => {
      if (prev[key]?.previewUrl) URL.revokeObjectURL(prev[key].previewUrl);
      return { ...prev, [key]: null };
    });
  };

  const validateAndSetErrors = (targetStep: StepNumber): boolean => {
    const nextErrors = validateDaftarStep(targetStep, formData, uploads);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (!validateAndSetErrors(step)) {
      scrollToFormTop();
      return;
    }
    const nextStep = Math.min(4, step + 1) as StepNumber;
    setStep(nextStep);
    setMaxReachedStep((prev) => (nextStep > prev ? nextStep : prev));
    scrollToFormTop();
  };

  const handlePrevStep = () => {
    setErrors({});
    setStep(Math.max(1, step - 1) as StepNumber);
    scrollToFormTop();
  };

  const handleJumpToStep = (target: StepNumber) => {
    if (target > maxReachedStep && target > step) return;
    setErrors({});
    setStep(target);
    scrollToFormTop();
  };

  const handleSubmitRegistration = async () => {
    if (!validateAndSetErrors(4)) return;
    setIsSubmitting(true);
    setSubmitError(null);

    // Unggah setiap berkas <= 2MB secara terpisah agar tidak pernah melewati batas payload 4.5MB Vercel
    const filesToUpload = UPLOAD_FIELDS_META.filter(
      (field) => uploads[field.key]?.file
    );
    const uploadedObjects: Partial<Record<UploadFieldKey, UploadedObjectRef>> =
      {};
    const uploadedKeys: string[] = [];

    try {
      for (let i = 0; i < filesToUpload.length; i += 1) {
        const field = filesToUpload[i];
        const fileItem = uploads[field.key];
        if (!fileItem?.file) continue;

        setSubmitStatus(
          `Mengunggah berkas (${i + 1}/${filesToUpload.length})...`
        );

        const body = new FormData();
        body.append("fieldKey", field.key);
        body.append("file", fileItem.file);

        const uploadRes = await fetch("/api/uploads", {
          method: "POST",
          body,
        });
        const uploadData = (await uploadRes.json().catch(() => ({}))) as {
          objectKey?: string;
          fileName?: string;
          contentType?: string;
          fileSize?: number;
          error?: string;
        };

        if (!uploadRes.ok || !uploadData.objectKey) {
          await cleanupUploadedObjects(uploadedKeys);
          setSubmitError(
            uploadData.error ?? `Gagal mengunggah ${field.label}.`
          );
          scrollToFormTop();
          return;
        }

        uploadedKeys.push(uploadData.objectKey);
        uploadedObjects[field.key] = {
          objectKey: uploadData.objectKey,
          fileName: uploadData.fileName ?? fileItem.name,
          contentType: uploadData.contentType ?? fileItem.type,
          fileSize: uploadData.fileSize ?? fileItem.size,
        };
      }

      setSubmitStatus("Menyimpan formulir...");

      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          payload: buildRegistrationPayload(formData),
          uploadedObjects,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        registration?: SubmittedRegistration;
        error?: string;
      };

      if (!response.ok || !data.registration) {
        await cleanupUploadedObjects(uploadedKeys);
        setSubmitError(
          data.error ?? "Gagal mengirim pendaftaran SPMB. Silakan coba lagi."
        );
        scrollToFormTop();
        return;
      }

      try {
        const existingRaw = window.localStorage.getItem(STORAGE_KEY);
        const existingList: SubmittedRegistration[] = existingRaw
          ? (JSON.parse(existingRaw) as SubmittedRegistration[])
          : [];
        const updatedList = [
          data.registration,
          ...existingList.filter(
            (item) =>
              item.registrationNumber !== data.registration?.registrationNumber
          ),
        ];
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      } catch {
        // Ignore restricted storage
      }

      setSubmittedRecord(data.registration);
      scrollToFormTop();
    } catch {
      await cleanupUploadedObjects(uploadedKeys);
      setSubmitError(
        "Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi."
      );
      scrollToFormTop();
    } finally {
      setIsSubmitting(false);
      setSubmitStatus(null);
    }
  };

  const handleCopyRegNumber = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.registrationNumber);
      setCopiedRegNumber(true);
      window.setTimeout(() => setCopiedRegNumber(false), 2000);
    } catch {
      setCopiedRegNumber(false);
    }
  };

  const handleResetAll = () => {
    for (const url of previewUrlsRef.current) URL.revokeObjectURL(url);
    previewUrlsRef.current = [];
    setFormData(INITIAL_FORM_DATA);
    setUploads(INITIAL_UPLOADS);
    setErrors({});
    setSubmitError(null);
    setSubmitStatus(null);
    setStep(1);
    setMaxReachedStep(1);
    setSubmittedRecord(null);
    setCopiedRegNumber(false);
    scrollToFormTop();
  };

  return {
    step,
    maxReachedStep,
    formData,
    uploads,
    errors,
    dragOverKey,
    setDragOverKey,
    isSubmitting,
    submitStatus,
    submitError,
    submittedRecord,
    copiedRegNumber,
    updateField,
    toggleProgramMinat,
    handleSameAddressToggle,
    handleManualParentAddressChange,
    handleFileAssign,
    handleFileRemove,
    handleNextStep,
    handlePrevStep,
    handleJumpToStep,
    handleSubmitRegistration,
    handleCopyRegNumber,
    handleResetAll,
  };
}
