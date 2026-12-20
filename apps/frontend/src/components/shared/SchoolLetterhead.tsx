import Image from "next/image";
import { MEDIA_ASSETS } from "@/lib/media-assets";

interface SchoolLetterheadProps {
  subtitle?: string;
  eyebrow?: string;
  size?: "sm" | "md";
  italicSubtitle?: boolean;
}

export function SchoolLetterhead({
  subtitle = "NPSN 10814985, Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota Bandar Lampung",
  eyebrow,
  size = "sm",
  italicSubtitle = false,
}: SchoolLetterheadProps) {
  const logoSize = size === "md" ? 56 : 40;
  const wrapperClass =
    size === "md"
      ? "h-14 w-14 shrink-0 flex items-center justify-center"
      : "h-12 w-12 rounded-xl border border-slate-200/80 bg-white p-1.5 flex items-center justify-center shrink-0";

  return (
    <div className="flex items-center gap-3.5">
      <div className={wrapperClass}>
        <Image
          src={MEDIA_ASSETS.brand.logo}
          alt="Logo SD My Dolphin Christian School"
          width={logoSize}
          height={logoSize}
          unoptimized
          className="h-full w-full object-contain"
        />
      </div>
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <p
          className={
            size === "md"
              ? "text-base font-extrabold tracking-tight text-[#1A235C] sm:text-lg"
              : "text-sm font-extrabold leading-snug text-[#1A235C] sm:text-base"
          }
        >
          SD Swasta My Dolphin Christian School
        </p>
        <p
          className={`mt-0.5 text-xs leading-snug ${
            italicSubtitle ? "italic text-[#1A235C]" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
