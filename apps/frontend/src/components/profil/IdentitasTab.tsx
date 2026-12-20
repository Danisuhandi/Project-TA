import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import {
  IDENTITY_LEFT_ITEMS,
  IDENTITY_RIGHT_ITEMS,
  type SchoolIdentityItem,
} from "./data/profil-data";

function IdentityDetailRow({ item }: { item: SchoolIdentityItem }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 transition-colors hover:bg-slate-50/60">
      <dt className="shrink-0 text-xs font-medium text-slate-500 sm:text-[13px]">
        {item.label}
      </dt>
      <dd className="max-w-[62%] text-right">
        {item.isBadge ? (
          <span className="inline-flex rounded-md border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
            {item.value}
          </span>
        ) : item.href ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#003696] hover:underline sm:text-[13px]"
          >
            {item.value}
          </a>
        ) : item.isMono ? (
          <span className="font-mono text-xs font-bold text-[#003696] sm:text-[13px]">
            {item.value}
          </span>
        ) : (
          <span className="block text-xs leading-relaxed font-bold text-slate-900 sm:text-[13px]">
            {item.value}
          </span>
        )}
      </dd>
    </div>
  );
}

export function IdentitasTab() {
  return (
    <div role="tabpanel">
      <ScrollReveal variant="fade-up" delay={40} duration={450}>
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:gap-5 sm:p-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-200/85 bg-white p-2 shadow-2xs sm:h-[72px] sm:w-[72px]">
            <Image
              src={MEDIA_ASSETS.brand.logo}
              alt="Logo SD My Dolphin Christian School"
              width={56}
              height={56}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <span className="inline-flex rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#003696] uppercase">
              TERAKREDITASI B
            </span>
            <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              SD Swasta My Dolphin Christian School
            </h3>
            <p className="mt-0.5 font-mono text-xs text-zinc-500 sm:text-[13px]">
              NPSN 10814985, Jenjang Sekolah Dasar (SD) Swasta
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="fade-up" delay={140} duration={600}>
        <div className="mt-5 rounded-2xl border border-slate-200/85 bg-white px-5 py-3 shadow-xs sm:px-8 sm:py-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
            <dl className="divide-y divide-slate-100">
              {IDENTITY_LEFT_ITEMS.map((item) => (
                <IdentityDetailRow key={item.label} item={item} />
              ))}
            </dl>

            <dl className="divide-y divide-slate-100 border-t border-slate-100 lg:border-t-0">
              {IDENTITY_RIGHT_ITEMS.map((item) => (
                <IdentityDetailRow key={item.label} item={item} />
              ))}
            </dl>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
