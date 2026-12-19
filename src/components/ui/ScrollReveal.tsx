"use client";

import { useEffect, useRef, useState } from "react";

export type ScrollRevealVariant =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
}

const HIDDEN_VARIANT_CLASSES: Record<ScrollRevealVariant, string> = {
  "fade-up": "opacity-0 translate-y-4",
  "fade-left": "opacity-0 translate-x-4",
  "fade-right": "opacity-0 -translate-x-4",
  "zoom-in": "opacity-0 scale-[0.98]",
};

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 480,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const cappedDuration = Math.min(duration, 520);
  const cappedDelay = Math.min(delay, 180);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${cappedDuration}ms`,
        transitionDelay: `${cappedDelay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : `will-change-[opacity,transform] ${HIDDEN_VARIANT_CLASSES[variant]}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
