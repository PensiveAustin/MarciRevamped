"use client";

/**
 * Helix gallery: photos sit on a ring wound along a shallow coil, and the
 * ring turns as you drag, scrub, click or let it drift.
 *
 * The interaction model is inspired by the "Helix Drift" template from
 * TemplateMo (https://templatemo.com/tm-630-helix-drift). No code or images
 * were copied from it; this is a from-scratch React implementation.
 *
 * Architecture (so it can be explained and defended):
 *  - React owns the MARKUP (plates, controls, ARIA state).
 *  - One effect owns the ANIMATION. It keeps `pos` (where the ring is now)
 *    and `target` (where it is heading), eases pos toward target with
 *    requestAnimationFrame, and writes transforms straight to the DOM. No
 *    React re-render happens per frame, and no frame runs while idle.
 *  - Each plate's placement is a pure function of its distance `d` from the
 *    ring position (see `place`). The radius/rise of the coil come from CSS
 *    variables (--rx, --ry), so breakpoints are pure CSS and the server-
 *    rendered first paint is already correct at any screen width.
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { RemotePhoto } from "@/components/RemotePhoto";
import type { Photo } from "@/content/site";

const STEP = 0.34; // radians of ring travel per plate
const COIL = 0.9; // vertical rise per plate along the coil
const FALL = 0.52; // how quickly plates shrink with distance
const EASE = 0.14; // fraction of the remaining distance covered each frame
const AUTOPLAY_MS = 4500;

const mod = (x: number, n: number) => ((x % n) + n) % n;
const pad = (n: number) => String(n).padStart(2, "0");

/** Placement of plate `i` when the ring is at `pos`. Pure, so SSR and runtime agree. */
function place(i: number, pos: number, n: number, range: number, blur: boolean) {
  const d = mod(i - pos + n / 2, n) - n / 2; // signed distance, -n/2 .. n/2
  const a = Math.abs(d);
  const th = d * STEP;
  const scale = Math.max(0.36, 1 / (1 + FALL * Math.pow(a, 1.15)));
  const opacity = Math.max(0.14, 1 - 0.34 * a);
  const sat = 0.28 + 0.72 / (1 + 0.9 * a);
  const bl = !blur || a < 1.6 ? 0 : Math.min(2.2, (a - 1.6) * 1.1);
  return {
    a,
    hidden: a > range + 0.5,
    // --rx / --ry are unitless CSS variables, so `calc(var(--rx) * 0.3px)` is a length.
    transform:
      `translate(-50%,-50%) translate3d(calc(var(--rx) * ${Math.sin(th).toFixed(4)}px),` +
      `calc(var(--ry) * ${(-Math.sin(d * COIL)).toFixed(4)}px),0) ` +
      `rotateY(${(-th * 57.2958 * 0.85).toFixed(2)}deg) rotateZ(${(d * 1.4).toFixed(2)}deg) scale(${scale.toFixed(4)})`,
    opacity: Number(opacity.toFixed(3)),
    z: Math.round(1000 - a * 10),
    filter: `saturate(${sat.toFixed(3)})${bl ? ` blur(${bl.toFixed(2)}px)` : ""}`,
  };
}

type Api = {
  go: (delta: number) => void;
  goTo: (i: number) => void;
  select: (i: number) => void;
};

export function HelixGallery({ photos, label, tone = "light" }: { photos: Photo[]; label: string; tone?: "light" | "dark" }) {
  const n = photos.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const plateEls = useRef<(HTMLButtonElement | null)[]>([]);
  const api = useRef<Api | null>(null);
  const started = useRef(false);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [engaged, setEngaged] = useState(false); // pointer over / focus inside: never auto-advance under the user
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  /* ---------------- the animation engine (one effect, no per-frame React work) ---------------- */
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track || n < 2) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqNarrow = window.matchMedia("(max-width: 899px)");
    const st = { pos: 0, target: 0, raf: 0, running: false, active: 0, moved: false };

    const paint = () => {
      const range = mqNarrow.matches ? 3 : 5;
      let near = 999;
      let nearI = 0;
      for (let i = 0; i < n; i++) {
        const el = plateEls.current[i];
        if (!el) continue;
        const p = place(i, st.pos, n, range, !mqNarrow.matches);
        if (p.hidden) {
          if (el.style.display !== "none") el.style.display = "none";
          continue;
        }
        if (el.style.display === "none") el.style.display = "";
        if (p.a < near) {
          near = p.a;
          nearI = i;
        }
        el.style.transform = p.transform;
        el.style.opacity = String(p.opacity);
        const z = String(p.z);
        if (el.style.zIndex !== z) el.style.zIndex = z; // write only on change: restacking mid-composite flickers
        const media = el.firstElementChild as HTMLElement | null;
        if (media) media.style.filter = p.filter;
      }
      // Scrubber: photos 1..n map across the track; the wrap segment sweeps the thumb back to the start.
      const v = mod(st.pos, n);
      const frac = Math.max(0, Math.min(1, v <= n - 1 ? v / (n - 1) : 1 - (v - (n - 1))));
      if (fillRef.current) fillRef.current.style.width = `${frac * 100}%`;
      if (thumbRef.current) thumbRef.current.style.left = `${frac * 100}%`;
      if (nearI !== st.active) {
        st.active = nearI;
        setActive(nearI);
      }
    };

    const loop = () => {
      st.pos += (st.target - st.pos) * EASE;
      if (Math.abs(st.target - st.pos) < 0.0015) { // under half a pixel: visually settled
        st.pos = st.target;
        st.running = false;
        paint();
        return; // idle: no more frames until something moves the target
      }
      paint();
      st.raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (Math.abs(st.target) > n * 2) {
        // keep numbers small: shift both by whole turns of the ring
        const k = Math.round(st.target / n) * n;
        st.target -= k;
        st.pos -= k;
      }
      if (mqReduce.matches) {
        st.pos = st.target; // reduced motion: jump, don't glide
        paint();
        return;
      }
      if (!st.running) {
        st.running = true;
        st.raf = requestAnimationFrame(loop);
      }
    };

    const nearest = (i: number) => mod(i - st.pos + n / 2, n) - n / 2;

    api.current = {
      go: (delta) => {
        st.target = Math.round(st.target) + delta;
        kick();
      },
      goTo: (i) => {
        st.target = Math.round(st.pos + nearest(i));
        kick();
      },
      select: (i) => {
        if (st.moved) return; // the click that ends a drag is not a selection
        api.current?.goTo(i);
      },
    };

    /* ---- drag the stage (capture only after a 4px threshold so plain clicks still reach the plate) ---- */
    let down = false;
    let startX = 0;
    let startT = 0;
    let lastX = 0;
    let lastTime = 0;
    let vel = 0;
    const plateW = () => plateEls.current[0]?.offsetWidth || 400;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true;
      st.moved = false;
      startX = lastX = e.clientX;
      startT = st.target;
      lastTime = performance.now();
      vel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!st.moved && Math.abs(dx) > 4) {
        st.moved = true;
        setPlaying(false); // the user took control: stop drifting
        stage.classList.add("grabbing");
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {}
      }
      if (!st.moved) return;
      st.target = startT - dx / (plateW() * 0.62);
      const now = performance.now();
      if (now > lastTime) {
        vel = (e.clientX - lastX) / (now - lastTime);
        lastX = e.clientX;
        lastTime = now;
      }
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      stage.classList.remove("grabbing");
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {}
      if (!st.moved) return;
      const flick = Math.max(-2.2, Math.min(2.2, -vel * 0.34)); // inertia, then settle on a whole photo
      st.target = Math.round(st.target + flick);
      kick();
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    const noDrag = (e: Event) => e.preventDefault();
    stage.addEventListener("dragstart", noDrag);

    /* ---- wheel: ONLY horizontal gestures turn the ring; vertical wheel keeps scrolling the page ---- */
    let wheelTimer = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      setPlaying(false);
      st.target += Math.max(-0.9, Math.min(0.9, e.deltaX * 0.0032));
      kick();
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        st.target = Math.round(st.target);
        kick();
      }, 170);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });

    /* ---- scrubber: pointer drag along the track ---- */
    let scrubbing = false;
    const scrubTo = (clientX: number) => {
      const r = track.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const want = frac * (n - 1);
      const base = Math.round((st.pos - want) / n) * n; // nearest equivalent turn of the ring
      st.target = want + base;
      kick();
    };
    const sDown = (e: PointerEvent) => {
      setPlaying(false);
      scrubbing = true;
      try {
        track.setPointerCapture(e.pointerId);
      } catch {}
      scrubTo(e.clientX);
      e.preventDefault();
      track.focus();
    };
    const sMove = (e: PointerEvent) => scrubbing && scrubTo(e.clientX);
    const sUp = () => {
      if (!scrubbing) return;
      scrubbing = false;
      st.target = Math.round(st.target);
      kick();
    };
    track.addEventListener("pointerdown", sDown);
    track.addEventListener("pointermove", sMove);
    track.addEventListener("pointerup", sUp);
    track.addEventListener("pointercancel", sUp);

    const onBreakpoint = () => paint();
    mqNarrow.addEventListener("change", onBreakpoint);
    paint();

    /* ---- start drifting the first time the gallery scrolls into view (never for reduced motion) ---- */
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !started.current && !mqReduce.matches) {
          started.current = true;
          setPlaying(true);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(stage);

    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(st.raf);
      window.clearTimeout(wheelTimer);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("dragstart", noDrag);
      stage.removeEventListener("wheel", onWheel);
      track.removeEventListener("pointerdown", sDown);
      track.removeEventListener("pointermove", sMove);
      track.removeEventListener("pointerup", sUp);
      track.removeEventListener("pointercancel", sUp);
      mqNarrow.removeEventListener("change", onBreakpoint);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      api.current = null;
    };
  }, [n]);

  /* ---------------- autoplay: a timer re-armed on every change, so manual moves restart it ---------------- */
  useEffect(() => {
    if (!playing || !inView || engaged || !tabVisible) return;
    const id = window.setTimeout(() => api.current?.go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, inView, engaged, tabVisible, active]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLElement && e.target.getAttribute("role") === "slider") return; // slider has its own keys
    if (e.key === "ArrowLeft") {
      api.current?.go(-1);
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      api.current?.go(1);
      e.preventDefault();
    }
  };

  const onSliderKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    if (k === "ArrowLeft" || k === "ArrowDown") api.current?.go(-1);
    else if (k === "ArrowRight" || k === "ArrowUp") api.current?.go(1);
    else if (k === "Home") api.current?.goTo(0);
    else if (k === "End") api.current?.goTo(n - 1);
    else return;
    e.preventDefault();
    e.stopPropagation();
    setPlaying(false);
  };

  return (
    <div
      className={tone === "dark" ? "helix-dark" : undefined}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      onKeyDown={onKeyDown}
    >
      {/* The stage runs edge to edge; the 3D perspective lives here. */}
      <div ref={stageRef} className="helix-stage" role="group" aria-roledescription="carousel" aria-label={label}>
        {photos.map((p, i) => {
          const init = place(i, 0, n, 5, true); // server-rendered first frame (ring at position 0)
          const style: CSSProperties = { transform: init.transform, opacity: init.opacity, zIndex: init.z };
          return (
            <button
              key={p.src}
              ref={(el) => {
                plateEls.current[i] = el;
              }}
              type="button"
              className="helix-plate"
              style={style}
              aria-label={p.alt}
              aria-current={active === i ? "true" : undefined}
              onClick={() => api.current?.select(i)}
              onFocus={() => api.current?.goTo(i)}
            >
              <span className="helix-media" style={{ filter: init.filter }}>
                <RemotePhoto src={p.src} alt="" fill unoptimized draggable={false} sizes="(min-width:900px) 44vw, 80vw" className="object-cover" loading="lazy" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Controls only appear when scripting is available (see .helix-controls in globals.css). */}
      <div className="container-x helix-controls mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-outline !min-h-11 !w-11 !px-0" aria-label="Previous photo" onClick={() => api.current?.go(-1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          <button
            type="button"
            className="btn btn-outline !min-h-11 !w-11 !px-0"
            aria-pressed={playing}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
            </svg>
          </button>
          <button type="button" className="btn btn-outline !min-h-11 !w-11 !px-0" aria-label="Next photo" onClick={() => api.current?.go(1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>

        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Choose photo"
          aria-valuemin={1}
          aria-valuemax={n}
          aria-valuenow={active + 1}
          aria-valuetext={`Photo ${active + 1} of ${n}`}
          className="scrub"
          onKeyDown={onSliderKey}
        >
          <span className="scrub-line" aria-hidden="true">
            <span ref={fillRef} className="scrub-fill" />
          </span>
          {photos.map((p, i) => (
            <span key={p.src} className="scrub-tick" data-on={active === i} style={{ left: `${(i / (n - 1)) * 100}%` }} aria-hidden="true" />
          ))}
          <span ref={thumbRef} className="scrub-thumb" aria-hidden="true" />
        </div>

        {/* Announce position politely only when NOT auto-advancing, so a drifting gallery never chatters. */}
        <p className="font-display text-xl tabular-nums" aria-live={playing ? "off" : "polite"}>
          {pad(active + 1)} <span className="opacity-60">/ {pad(n)}</span>
        </p>
      </div>
    </div>
  );
}
