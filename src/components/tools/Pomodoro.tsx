"use client";
import { useEffect, useRef, useState } from "react";

const modes = { focus: { label: "Focus", min: 25 }, short: { label: "Short break", min: 5 }, long: { label: "Long break", min: 15 } };
type Mode = keyof typeof modes;

export default function Pomodoro() {
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(modes.focus.min * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);
  const end = useRef(0);

  useEffect(() => {
    if (!running) return;
    end.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((end.current - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        setRunning(false);
        try { new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=").play(); } catch {}
        if (mode === "focus") setDone((d) => d + 1);
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const pick = (m: Mode) => { setMode(m); setRunning(false); setLeft(modes[m].min * 60); };
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  const pct = 100 - (left / (modes[mode].min * 60)) * 100;

  return (
    <div className="mx-auto max-w-md text-center">
      <div className="flex justify-center gap-2">
        {(Object.keys(modes) as Mode[]).map((m) => (
          <button key={m} onClick={() => pick(m)} aria-pressed={mode === m} className={`rounded-full border px-4 py-2 text-sm ${mode === m ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300 bg-white"}`}>{modes[m].label}</button>
        ))}
      </div>
      <p className="mt-8 font-mono text-7xl font-bold tabular-nums" aria-live="polite">{mm}:{ss}</p>
      <div className="mx-auto mt-6 h-2 overflow-hidden rounded-full bg-brand-100"><div className="h-full bg-brand-600 transition-all" style={{ width: `${pct}%` }} /></div>
      <div className="mt-8 flex justify-center gap-3">
        <button onClick={() => setRunning(!running)} disabled={left === 0} className="btn-primary min-w-32 disabled:opacity-50">{running ? "Pause" : "Start"}</button>
        <button onClick={() => pick(mode)} className="btn-ghost">Reset</button>
      </div>
      <p className="mt-6 text-sm text-muted">Focus sessions completed: <b className="text-ink">{done}</b>. Take a long break after 4.</p>
    </div>
  );
}
