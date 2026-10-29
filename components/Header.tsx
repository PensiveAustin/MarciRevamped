"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/**
 * Fixed header that floats transparent over the hero photograph, then turns into
 * a solid paper bar once you scroll (no blur, no glass). Mobile menu follows the
 * WAI-ARIA "disclosure navigation" pattern: a real <button> with aria-expanded /
 * aria-controls toggles a normal list of links; Esc closes it and returns focus.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      data-solid={solid}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-rule bg-paper text-charcoal" : "on-dark border-transparent bg-transparent text-paper"
      }`}
    >
      <div className="container-x flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 flex-col justify-center leading-none">
          <span className="font-display text-[1.45rem] tracking-tight">{site.name}</span>{" "}
          <span className={`mt-1 hidden text-[0.6875rem] font-semibold uppercase tracking-[0.16em] sm:block ${solid ? "text-ink-soft" : "text-paper/85"}`}>
            {site.brokerage}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {site.nav.map((item) => (
              <li key={item.label}>
                <a href={item.href} aria-current={item.current ? "page" : undefined} className="navlink hit">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phone.href} className={`btn !min-h-11 !px-4 sm:!px-5 ${solid ? "btn-primary" : "btn-paper"}`}>
            <span className="hidden lg:inline">{site.phone.display}</span>
            <span className="lg:hidden">Call</span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M4 4l14 14M18 4L4 18" /> : <path d="M3 7h16M3 15h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Primary mobile" className="menu-panel border-t border-rule bg-paper text-charcoal md:hidden">
          <ul className="container-x py-2">
            {site.nav.map((item) => (
              <li key={item.label} className="border-b border-rule last:border-0">
                <a
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center font-display text-2xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
