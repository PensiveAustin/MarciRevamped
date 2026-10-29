"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger siblings by passing increasing delays (ms). */
  delay?: number;
  /** How far (CSS length) the element travels while fading in. */
  y?: string;
  as?: "div" | "li" | "p" | "article";
  /** "wipe" reveals a photo top-to-bottom instead of fading it. */
  variant?: "fade" | "wipe";
};

/**
 * Fades/slides content in once, the first time it scrolls into view.
 *
 * How it works: the element gets the `.reveal` class (hidden state lives in
 * globals.css, and only applies when motion is allowed). One
 * IntersectionObserver flips `data-in="true"` and then stops watching, so
 * there is no ongoing scroll listener and no layout thrashing.
 */
export function Reveal({ children, className = "", delay = 0, y, as = "div", variant = "fade" }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.in = "true";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.in = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--reveal-delay": `${delay}ms`, ...(y ? { "--reveal-y": y } : {}) } as CSSProperties;

  const Tag = as as ElementType; // cast: the allowed tags all accept ref/className/style
  return (
    <Tag ref={ref} className={`${variant === "wipe" ? "reveal-wipe" : "reveal"} ${className}`} style={style}>
      {children}
    </Tag>
  );
}
