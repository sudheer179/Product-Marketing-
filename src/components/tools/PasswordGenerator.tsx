"use client";
import { useCallback, useState } from "react";
import { CopyButton } from "./ui";

const sets = { lower: "abcdefghijkmnopqrstuvwxyz", upper: "ABCDEFGHJKLMNPQRSTUVWXYZ", digits: "23456789", symbols: "!@#$%^&*()-_=+[]{};:,.?" };
type Opts = Record<keyof typeof sets, boolean>;

function generate(length: number, opts: Opts) {
  const pool = (Object.keys(sets) as (keyof typeof sets)[]).filter((k) => opts[k]).map((k) => sets[k]).join("");
  if (!pool) return "";
  const out = new Uint32Array(length);
  crypto.getRandomValues(out);
  return Array.from(out, (n) => pool[n % pool.length]).join("");
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState<Opts>({ lower: true, upper: true, digits: true, symbols: true });
  const [pw, setPw] = useState("");
  const make = useCallback(() => setPw(generate(length, opts)), [length, opts]);
  const strength = length >= 16 && Object.values(opts).filter(Boolean).length >= 3 ? "Strong" : length >= 12 ? "Good" : "Weak";
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <output className="field flex-1 truncate font-mono text-base" aria-live="polite">{pw || "Press Generate"}</output>
        <CopyButton text={pw} />
      </div>
      <label className="block text-sm font-medium">Length: {length}
        <input type="range" min={6} max={64} value={length} onChange={(e) => setLength(+e.target.value)} className="mt-2 w-full accent-brand-600" />
      </label>
      <div className="flex flex-wrap gap-4 text-sm">
        {(Object.keys(sets) as (keyof Opts)[]).map((k) => (
          <label key={k} className="flex items-center gap-2 capitalize"><input type="checkbox" checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} className="accent-brand-600" />{k}</label>
        ))}
      </div>
      <div className="flex items-center gap-3"><button onClick={make} className="btn-primary">Generate</button><span className="text-sm text-muted">Strength: <b>{strength}</b></span></div>
    </div>
  );
}
