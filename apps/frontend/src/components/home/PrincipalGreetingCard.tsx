import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MEDIA_ASSETS } from "@/lib/media-assets";

export function PrincipalGreetingCard() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_10px_34px_-14px_rgba(0,54,150,0.12)] sm:p-10">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
        <ScrollReveal
          variant="fade-right"
          delay={0}
          className="flex flex-col items-center text-center md:col-span-4 lg:col-span-3"
        >
          <div className="relative h-52 w-40 overflow-hidden rounded-2xl bg-slate-100 shadow-sm sm:h-60 sm:w-48">
            <Image
              src={MEDIA_ASSETS.staff.erminaDeasya}
              alt="Ermina Deasya Zwesty, S.Pd., M.Pd."
              fill
              sizes="(max-width: 640px) 160px, 192px"
              className="object-cover object-top"
            />
          </div>

          <div className="mt-4">
            <p className="text-sm leading-snug font-bold text-slate-900">
              Ermina Deasya Zwesty, S.Pd., M.Pd.
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#003696]">
              Kepala Sekolah
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-left"
          delay={100}
          className="md:col-span-8 lg:col-span-9"
        >
          <p className="text-xs font-bold tracking-[0.14em] text-[#003696] uppercase">
            Sambutan Kepala Sekolah
          </p>

          <h2 className="mt-2 text-xl leading-snug font-extrabold tracking-tight text-slate-900 sm:mt-2.5 sm:text-[28px]">
            Bertumbuh dalam Iman, Ilmu, dan Karakter
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Selamat datang di SD My Dolphin Christian School Bandar Lampung.
            Kami menghadirkan Kurikulum Merdeka yang bermakna, didukung
            pembinaan karakter Kristiani, budaya 5S, serta pengenalan Koding dan
            seni budaya agar setiap anak tumbuh cerdas, jujur, dan kreatif.
          </p>

          <blockquote className="mt-5 border-l-2 border-[#003696] pl-4 text-sm font-semibold text-slate-800">
            &ldquo;Mari bertumbuh bersama kami, Let&rsquo;s Open Your Mind With
            Us. Tuhan Yesus memberkati.&rdquo;
          </blockquote>
        </ScrollReveal>
      </div>
    </div>
  );
}
