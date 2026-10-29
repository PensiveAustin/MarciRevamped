"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

type State = "unknown" | "open" | "before" | "after";

/** Where "now" falls in the office schedule, evaluated in the office's own time zone (Pacific). */
function readState(): State {
  const s = site.contact.schedule;
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: s.tz, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const minutes = get("hour") * 60 + get("minute");
  return minutes < s.openMin ? "before" : minutes >= s.closeMin ? "after" : "open";
}

// useSyncExternalStore: the server renders "unknown" (no wrong guess in the HTML),
// the browser then reads the real time, and a 30s tick keeps it current.
const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 30_000);
  return () => window.clearInterval(id);
};
export function useOpenStatus(): State {
  return useSyncExternalStore(subscribe, readState, () => "unknown" as State);
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const state = useOpenStatus();
  const s = site.contact.schedule;
  const text =
    state === "open"
      ? `Open now · closes ${s.closeLabel}`
      : state === "before"
        ? `Closed now · opens ${s.openLabel}`
        : state === "after"
          ? `Closed now · opens tomorrow ${s.openLabel}`
          : "Open now";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} data-state={state}>
      <span aria-hidden="true" className={`h-2 w-2 ${state === "open" ? "bg-[#7fb06f]" : "bg-current opacity-50"}`} />
      {/* While unknown, keep the line's space reserved but invisible so nothing jumps. */}
      <span className={state === "unknown" ? "invisible" : undefined}>{text}</span>
    </span>
  );
}
