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
  "fade-up": "opacity-0 translate-y-8",
  "fade-left": "opacity-0 translate-x-8",
  "fade-right": "opacity-0 -translate-x-8",
  "zoom-in": "opacity-0 scale-[0.96]",
};

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 700,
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
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-[opacity,transform] will-change-transform motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : HIDDEN_VARIANT_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
