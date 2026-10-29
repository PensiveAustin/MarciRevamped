"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { OpenStatus } from "@/components/OpenStatus";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * The original shows "Open today 08:00 am – 07:00 pm" with a dropdown. Same idea here:
 * a disclosure button (real <button>, aria-expanded) reveals the week; a live
 * Open/Closed line is computed from the posted hours.
 */
export function OfficeHours() {
  const [open, setOpen] = useState(false);
  const c = site.contact;
  const range = `${c.schedule.openLabel} – ${c.schedule.closeLabel}`;
  return (
    <div>
      <h3 className="eyebrow">{c.hoursTitle}</h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="hours-week"
        onClick={() => setOpen((v) => !v)}
        className="mt-3 flex min-h-12 w-full items-center justify-between gap-4 border-y border-charcoal/70 py-3 text-left"
      >
        <span>
          <span className="font-semibold">Open today</span> <span className="text-moss">{range}</span>
        </span>
        <svg width="14" height="9" viewBox="0 0 14 9" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M1 1.5l6 6 6-6" />
        </svg>
      </button>
      <ul id="hours-week" hidden={!open} className="border-b border-rule">
        {DAYS.map((d) => (
          <li key={d} className="flex justify-between gap-6 border-t border-rule py-2 first:border-t-0 text-[0.9375rem]">
            <span>{d}</span>
            <span className="text-ink-soft">{range}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-semibold text-moss">
        <OpenStatus />
      </p>
      <p className="mt-3">{c.hours}</p>
      <p className="mt-1 text-ink-soft">{c.hoursNote}</p>
    </div>
  );
}
