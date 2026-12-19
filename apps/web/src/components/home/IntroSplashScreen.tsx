"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MEDIA_ASSETS } from "@/lib/media-assets";

let hasIntroPlayed = false;

type SplashPhase = "enter" | "loading" | "exit" | "done";

export function IntroSplashScreen() {
  const pathname = usePathname();
  const isLoginRoute = pathname?.startsWith("/login") ?? false;
  const [isVisible, setIsVisible] = useState<boolean>(
    () => !hasIntroPlayed && !isLoginRoute
  );
  const [phase, setPhase] = useState<SplashPhase>("enter");

  useEffect(() => {
    hasIntroPlayed = true;
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const rafId = window.requestAnimationFrame(() => {
        setPhase("done");
        setIsVisible(false);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    document.body.style.overflow = "hidden";

    const loadingTimer = window.setTimeout(() => {
      setPhase("loading");
    }, 60);

    const exitTimer = window.setTimeout(() => {
      setPhase("exit");
    }, 1120);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 1580);

    return () => {
      window.clearTimeout(loadingTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  if (!isVisible || phase === "done") {
    return null;
  }

  const isEnter = phase === "enter";
  const isExit = phase === "exit";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFB] transition-[opacity,transform] duration-[440ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExit ? "pointer-events-none -translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Garis Aksen Tipis di Tepian Atas */}
      <div className="fixed top-0 right-0 left-0 h-[2.5px] bg-gradient-to-r from-[#14275E] via-[#1C367E] to-[#27489E]" />

      {/* Konten Minimalis di Tengah */}
      <div
        className={`flex flex-col items-center px-6 text-center transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isEnter ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <Image
          src={MEDIA_ASSETS.brand.logo}
          alt="Logo SD My Dolphin Christian School"
          width={144}
          height={144}
          unoptimized
          priority
          className="h-32 w-32 object-contain sm:h-36 sm:w-36"
        />

        <p className="mt-4 text-base font-bold tracking-tight text-zinc-950 sm:text-lg">
          SD My Dolphin Christian School
        </p>

        <p className="mt-1 text-xs font-medium text-zinc-500">
          Bandar Lampung
        </p>

        {/* Bar Progres Minimalis Berbasis GPU scaleX */}
        <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-zinc-200/90 sm:w-44">
          <div
            className={`h-full w-full origin-left rounded-full bg-gradient-to-r from-[#14275E] via-[#1C367E] to-[#27489E] transition-transform duration-[960ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isEnter ? "scale-x-0" : "scale-x-100"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
