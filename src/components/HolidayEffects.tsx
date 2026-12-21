"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";

/*
 * Seasonal touches for the home page, based on the visitor's local date:
 *  - Snowflakes fall for a few seconds on each visit from Dec 1 to Jan 1.
 *  - A holiday banner shows over the same dates: "Merry Christmas & Happy New Year"
 *    up to Dec 25, then "Happy New Year" until Jan 1.
 * From Jan 2 nothing renders, and both come back on their own the next December.
 */

type Season = { snow: boolean; newYear: boolean; year: number };
const OFF = "off";

function seasonKey(now = new Date()) {
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  const snow = m === 11 || (m === 0 && d === 1);
  const newYear = !(m === 11 && d <= 25); // after Christmas the banner only wishes Happy New Year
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
      <HolidayBanner year={season.year} christmas={!season.newYear} />
      {season.snow && <Snow />}
    </>
  );
}

function HolidayBanner({ year, christmas }: { year: number; christmas: boolean }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="status" className="fade-up relative mx-auto mt-4 flex w-[calc(100%-2.5rem)] max-w-6xl items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-12 py-3 text-center text-white shadow-[0_14px_34px_-16px_rgba(160,12,36,0.8)] sm:w-[calc(100%-4rem)]">
      <span aria-hidden className="text-lg">{christmas ? "🎄" : "🎉"}</span>
      <p className="text-sm font-semibold sm:text-base">
        {christmas ? `Merry Christmas & Happy New Year ${year}!` : `Happy New Year ${year}!`}{" "}
        <span className="hidden font-normal text-white/85 sm:inline">Wishing you a bright year ahead from {site.shortName}.</span>
      </p>
      <span aria-hidden className="text-lg">✨</span>
      <button onClick={() => setOpen(false)} aria-label="Close holiday message" className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white">
        ×
      </button>
    </div>
  );
}

const SNOW_MS = 12000; // how long new flakes keep appearing; existing ones then drift out of view

type Flake = { x: number; y: number; size: number; vy: number; drift: number; phase: number; rot: number; spin: number; alpha: number; sprite: number };

/** Draws a six-armed snowflake crystal into its own small canvas so each frame is just a cheap image copy. */
function makeSprite(px: number, variant: number, dpr: number) {
  const c = document.createElement("canvas");
  c.width = c.height = Math.ceil(px * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  g.translate(px / 2, px / 2);
  const r = px / 2 - 2;
  g.strokeStyle = "#ffffff";
  g.lineCap = "round";
  g.lineWidth = Math.max(1.1, px / 16);
  g.shadowColor = "rgba(96,132,178,0.9)"; // icy blue edge so white flakes read on the light page
  g.shadowBlur = Math.max(1.5, px / 10);
  for (let i = 0; i < 6; i++) {
    g.save();
    g.rotate((i * Math.PI) / 3);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -r);
    const branches = variant === 0 ? [0.5] : variant === 1 ? [0.4, 0.68] : [0.3, 0.55, 0.78];
    for (const b of branches) {
      const len = r * (variant === 2 ? 0.26 : 0.32) * (1.15 - b * 0.5);
      g.moveTo(0, -r * b);
      g.lineTo(-len, -r * b - len);
      g.moveTo(0, -r * b);
      g.lineTo(len, -r * b - len);
    }
    g.stroke();
    g.restore();
  }
  g.beginPath();
  g.arc(0, 0, Math.max(1, px / 14), 0, Math.PI * 2);
  g.fillStyle = "#ffffff";
  g.fill();
  return c;
}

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

    const SPRITE_PX = 40;
    const sprites = [0, 1, 2].map((v) => makeSprite(SPRITE_PX, v, dpr));
    const count = Math.round(Math.min(70, Math.max(28, (w * h) / 22000)));
    const make = (top: boolean): Flake => {
      const size = 10 + Math.random() * 18; // drawn size in px
      return {
        x: Math.random() * w,
        y: top ? -size - Math.random() * 40 : -size - Math.random() * h,
        size,
        vy: 0.6 + (size / 28) * 1.3 + Math.random() * 0.4, // bigger flakes fall a little faster
        drift: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.02,
        alpha: 0.75 + Math.random() * 0.25,
        sprite: Math.floor(Math.random() * sprites.length),
      };
    };
    const flakes = Array.from({ length: count }, () => make(false));

    const start = performance.now();
    let last = start, raf = 0;
    const tick = (t: number) => {
      const step = Math.min(3, (t - last) / 16.7);
      last = t;
      const spawning = t - start < SNOW_MS;
      ctx.clearRect(0, 0, w, h);
      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.y += f.vy * step;
        f.phase += 0.015 * step;
        f.x += Math.sin(f.phase) * f.drift * 0.6 * step;
        f.rot += f.spin * step;
        if (f.y > h + f.size) {
          if (spawning) flakes[i] = make(true);
          else flakes.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sprites[f.sprite], -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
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
