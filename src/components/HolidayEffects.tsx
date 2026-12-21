"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";

/*
 * Seasonal touches for the home page, based on the visitor's local date:
 *  - Snow falls for a few seconds on each visit from Dec 1 to Jan 1.
 *  - A "Happy New Year" banner shows on Dec 31 and Jan 1.
 * From Jan 2 nothing renders, and both come back on their own the next December.
 */

type Season = { snow: boolean; newYear: boolean; year: number };
const OFF = "off";

function seasonKey(now = new Date()) {
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  const snow = m === 11 || (m === 0 && d === 1);
  const newYear = (m === 11 && d === 31) || (m === 0 && d === 1);
  if (!snow) return OFF;
  const year = m === 11 ? now.getFullYear() + 1 : now.getFullYear();
  return `${snow ? 1 : 0}${newYear ? 1 : 0}-${year}`;
}

function parse(key: string): Season | null {
  if (key === OFF) return null;
  const [flags, year] = key.split("-");
  return { snow: flags[0] === "1", newYear: flags[1] === "1", year: Number(year) };
}

const noop = () => () => {};

export default function HolidayEffects() {
  // Read the date only in the browser so the server-rendered page never differs from the client.
  const season = parse(useSyncExternalStore(noop, () => seasonKey(), () => OFF));
  if (!season) return null;
  return (
    <>
      {season.newYear && <NewYearBanner year={season.year} />}
      {season.snow && <Snow />}
    </>
  );
}

function NewYearBanner({ year }: { year: number }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="status" className="fade-up relative mx-auto mt-4 flex w-[calc(100%-2.5rem)] max-w-6xl items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-12 py-3 text-center text-white shadow-[0_14px_34px_-16px_rgba(160,12,36,0.8)] sm:w-[calc(100%-4rem)]">
      <span aria-hidden className="text-lg">🎉</span>
      <p className="text-sm font-semibold sm:text-base">
        Happy New Year {year}! <span className="font-normal text-white/85">Wishing you a bright year ahead from {site.shortName}.</span>
      </p>
      <span aria-hidden className="text-lg">✨</span>
      <button onClick={() => setOpen(false)} aria-label="Close New Year message" className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white">
        ×
      </button>
    </div>
  );
}

const SNOW_MS = 12000; // how long new flakes keep appearing; existing ones then drift out of view

type Flake = { x: number; y: number; r: number; vy: number; drift: number; phase: number; alpha: number };

function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.round(Math.min(140, Math.max(45, (w * h) / 11000)));
    const make = (top: boolean): Flake => ({
      x: Math.random() * w,
      y: top ? -10 - Math.random() * 40 : Math.random() * -h,
      r: 1.8 + Math.random() * 2.8,
      vy: 0.9 + Math.random() * 1.3, // px per frame
      drift: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.75 + Math.random() * 0.25,
    });
    const flakes = Array.from({ length: count }, () => make(false));

    const start = performance.now();
    let last = start, raf = 0;
    const tick = (t: number) => {
      const step = Math.min(3, (t - last) / 16.7);
      last = t;
      const spawning = t - start < SNOW_MS;
      ctx.clearRect(0, 0, w, h);
      ctx.shadowColor = "rgba(92,7,20,0.55)"; // soft halo so white flakes show on the light page too
      ctx.shadowBlur = 5;
      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.y += f.vy * step;
        f.phase += 0.012 * step;
        f.x += Math.sin(f.phase) * f.drift * 0.5 * step;
        if (f.y > h + 10) {
          if (spawning) flakes[i] = make(true);
          else flakes.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();
      }
      if (flakes.length) raf = requestAnimationFrame(tick);
      else canvas.style.display = "none";
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
