"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Lock, MessageCircle, SearchCheck } from "lucide-react";
import type {
  PublicSiteSettings,
  SerializedRegistration,
  SpmbTabKey,
} from "@spmb/shared";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { useSiteSettings } from "@/lib/use-site-settings";
import { STORAGE_KEY } from "./data/status-constants";
import {
  normalizeLocalRecord,
  type RawLocalRegistration,
} from "./cek-status-utils";
import { StatusDetailsGrid } from "./StatusDetailsGrid";
import { StatusGuideGrid } from "./StatusGuideGrid";
import { StatusNotFoundCard } from "./StatusNotFoundCard";
import { StatusSearchCard } from "./StatusSearchCard";
import { StatusSummaryCard } from "./StatusSummaryCard";

interface CekStatusSectionProps {
  embedded?: boolean;
  settings?: PublicSiteSettings;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function CekStatusSection({
  embedded = false,
  settings: providedSettings,
  onSwitchTab,
}: CekStatusSectionProps) {
  const { settings: fallbackSettings } = useSiteSettings();
  const settings = providedSettings ?? fallbackSettings;
  const [localRecords, setLocalRecords] = useState<SerializedRegistration[]>(
    []
  );
  const [query, setQuery] = useState("");
  const [verifyCode, setVerifyCode] = useState("");
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [lastSearchedQuery, setLastSearchedQuery] = useState("");
  const [result, setResult] = useState<SerializedRegistration | null>(null);
  const [copiedRegNo, setCopiedRegNo] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;

      const normalized = parsed
        .map((entry) =>
          entry && typeof entry === "object"
            ? normalizeLocalRecord(entry as RawLocalRegistration)
            : null
        )
        .filter((entry): entry is SerializedRegistration => entry !== null);

      const rafId = window.requestAnimationFrame(() => {
        setLocalRecords(normalized);
      });
      return () => window.cancelAnimationFrame(rafId);
    } catch {
      return undefined;
    }
  }, []);

  const allRecords: SerializedRegistration[] = localRecords;

  const executeSearch = async (rawTerm: string, rawVerify: string) => {
    const trimmed = rawTerm.trim();
    const verifyTrimmed = rawVerify.trim();
    if (!trimmed) {
      setSearchError("Masukkan Nomor Registrasi, Nama Siswa, atau Nomor WhatsApp.");
      return;
    }
    if (!verifyTrimmed) {
      setSearchError(
        "Masukkan 4 digit terakhir nomor WhatsApp atau Tanggal Lahir (YYYY-MM-DD)."
      );
      return;
    }

    setSearchError(null);
    setIsSearching(true);
    setCopiedRegNo(false);

    let matched: SerializedRegistration | null = null;

    try {
      const params = new URLSearchParams({
        q: trimmed,
        verify: verifyTrimmed,
      });
      const response = await fetch(`/api/registrations?${params.toString()}`);
      if (response.ok) {
        const data = (await response.json()) as {
          registration?: SerializedRegistration | null;
        };
        if (data.registration) matched = data.registration;
      } else if (response.status === 400) {
        const errData = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setSearchError(errData.error ?? "Format pencarian tidak valid.");
        setIsSearching(false);
        return;
      }
    } catch {
      // Fallback to local records only when offline
    }

    if (!matched) {
      const lowerTerm = trimmed.toLowerCase();
      const verifyDigits = verifyTrimmed.replace(/\D/g, "");

      matched =
        allRecords.find((rec) => {
          const matchesQuery =
            rec.registrationNumber.toLowerCase() === lowerTerm ||
            rec.namaLengkap.toLowerCase().includes(lowerTerm);
          if (!matchesQuery) return false;
          if (/^\d{4}-\d{2}-\d{2}$/.test(verifyTrimmed)) {
            return rec.tanggalLahir === verifyTrimmed;
          }
          const recDigits = rec.whatsapp.replace(/\D/g, "");
          return (
            verifyDigits.length === 4 &&
            recDigits.length >= 4 &&
            recDigits.endsWith(verifyDigits)
          );
        }) ?? null;
    }

    setLastSearchedQuery(trimmed);
    setResult(matched);
    setHasSearched(true);
    setIsSearching(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void executeSearch(query, verifyCode);
  };

  const handleQuickPick = (rec: SerializedRegistration) => {
    const phoneDigits = rec.whatsapp.replace(/\D/g, "");
    const autoVerify =
      phoneDigits.length >= 4
        ? phoneDigits.slice(-4)
        : (rec.tanggalLahir ?? "");
    setQuery(rec.registrationNumber);
    setVerifyCode(autoVerify);
    void executeSearch(rec.registrationNumber, autoVerify);
  };

  const handleClearSearch = () => {
    setQuery("");
    setVerifyCode("");
    setSearchError(null);
    setHasSearched(false);
    setResult(null);
    setLastSearchedQuery("");
    setCopiedRegNo(false);
    searchInputRef.current?.focus();
  };

  const handleCopyRegNo = async (regNo: string) => {
    try {
      await navigator.clipboard.writeText(regNo);
      setCopiedRegNo(true);
      window.setTimeout(() => setCopiedRegNo(false), 2000);
    } catch {
      setCopiedRegNo(false);
    }
  };

  const content = (
    <>
      {!embedded ? (
        <div className="print:hidden">
          <PageSectionHeader
            badgeLabel="Pelacakan SPMB Online"
            badgeIcon={SearchCheck}
            title="Cek Status Pendaftaran & Berkas"
            subtitle="Masukkan Nomor Registrasi SPMB, Nama Lengkap calon siswa, atau Nomor WhatsApp orang tua untuk memantau hasil verifikasi panitia sekolah."
          />
        </div>
      ) : null}

      <div className="mb-6 hidden border-b-2 border-[#003696] pb-4 print:block">
        <p className="text-xs font-bold tracking-wider text-[#003696] uppercase">
          Bukti Pelacakan Status SPMB Online
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900">
          SD SWASTA MY DOLPHIN CHRISTIAN SCHOOL
        </h2>
        <p className="mt-0.5 text-xs text-slate-600">
          Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota
          Bandar Lampung. Telp/WA: 0812-7249-733
        </p>
      </div>

      {!settings.statusCheckOpen ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#003696]/10 text-[#003696]">
            <Lock className="h-5 w-5" strokeWidth={2} />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-slate-900 sm:text-xl">
            Layanan Cek Status Dinonaktifkan Sementara
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
            Panitia SPMB sedang melakukan pembaruan data verifikasi. Untuk
            informasi status pendaftaran, silakan hubungi panitia melalui
            WhatsApp.
          </p>
          <a
            href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, "") || "628127249733"}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-[#003696] px-5 text-xs font-bold text-white transition-colors hover:bg-[#002875] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            <span>Hubungi Panitia WhatsApp</span>
          </a>
        </div>
      ) : (
        <>
          <StatusSearchCard
            embedded={embedded}
            query={query}
            verifyCode={verifyCode}
            isSearching={isSearching}
            searchError={searchError}
            latestLocalRecord={localRecords[0] ?? null}
            searchInputRef={searchInputRef}
            onQueryChange={(val) => {
              setQuery(val);
              if (searchError) setSearchError(null);
            }}
            onVerifyChange={(val) => {
              setVerifyCode(val);
              if (searchError) setSearchError(null);
            }}
            onSubmit={handleSubmit}
            onQuickPick={handleQuickPick}
            onClear={handleClearSearch}
          />

          {!hasSearched ? <StatusGuideGrid /> : null}

          {hasSearched && result ? (
            <div key={result.registrationNumber} className="mt-6 space-y-5">
              <StatusSummaryCard
                result={result}
                copiedRegNo={copiedRegNo}
                onCopyRegNo={handleCopyRegNo}
                onPrint={() => window.print()}
              />
              <StatusDetailsGrid result={result} />
            </div>
          ) : null}

          {hasSearched && !result ? (
            <StatusNotFoundCard
              lastSearchedQuery={lastSearchedQuery}
              onClearSearch={handleClearSearch}
              onSwitchTab={onSwitchTab}
            />
          ) : null}
        </>
      )}
    </>
  );

  if (embedded) return <div>{content}</div>;

  return (
    <section className="overflow-x-clip bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {content}
      </div>
    </section>
  );
}
