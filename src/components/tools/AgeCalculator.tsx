"use client";
import { useState } from "react";

function diff(from: Date, to: Date) {
  let y = to.getFullYear() - from.getFullYear(), m = to.getMonth() - from.getMonth(), d = to.getDate() - from.getDate();
  if (d < 0) { m--; d += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  return { y, m, d };
}
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function AgeCalculator() {
  const [dob, setDob] = useState("2000-01-15");
  const [on, setOn] = useState(() => iso(new Date()));
  const a = dob && on ? parse(dob) : null, b = dob && on ? parse(on) : null;
  const valid = a && b && !isNaN(+a) && !isNaN(+b) && a <= b;
  const r = valid ? diff(a, b) : null;
  const days = valid ? Math.round((+b - +a) / 86400000) : 0;
  let nextIn = 0;
  if (valid) {
    let next = new Date(b.getFullYear(), a.getMonth(), a.getDate());
    if (next < b) next = new Date(b.getFullYear() + 1, a.getMonth(), a.getDate());
    nextIn = Math.round((+next - +b) / 86400000);
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Date of birth<input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="field mt-1" /></label>
        <label className="text-sm font-medium">Age on<input type="date" value={on} onChange={(e) => setOn(e.target.value)} className="field mt-1" /></label>
      </div>
      {r ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-brand-50 p-4 sm:col-span-3"><p className="text-xs text-muted">Age</p><p className="text-3xl font-bold text-brand-700">{r.y} years, {r.m} months, {r.d} days</p></div>
          <div className="rounded-xl bg-soft p-4"><p className="text-xs text-muted">Total days</p><p className="text-xl font-bold">{days.toLocaleString()}</p></div>
          <div className="rounded-xl bg-soft p-4"><p className="text-xs text-muted">Total weeks</p><p className="text-xl font-bold">{Math.floor(days / 7).toLocaleString()}</p></div>
          <div className="rounded-xl bg-soft p-4"><p className="text-xs text-muted">Next birthday</p><p className="text-xl font-bold">{nextIn === 0 ? "Today! 🎉" : `in ${nextIn} days`}</p></div>
        </div>
      ) : <p className="text-sm text-brand-700">Choose a birth date on or before the second date.</p>}
    </div>
  );
}
