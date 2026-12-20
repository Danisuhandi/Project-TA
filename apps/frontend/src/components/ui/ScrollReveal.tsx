import type { ReactNode } from "react";

export type ScrollRevealVariant =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
}

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}
