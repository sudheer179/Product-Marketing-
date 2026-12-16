"use client";
import { useState } from "react";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function EmiCalculator() {
  const [amount, setAmount] = useState(250000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const n = years * 12, r = rate / 1200;
  const emi = n > 0 ? (r === 0 ? amount / n : (amount * r * (1 + r) ** n) / ((1 + r) ** n - 1)) : 0;
  const total = emi * n, interest = total - amount;
  const pct = total > 0 ? (amount / total) * 100 : 100;
  const field = (label: string, value: number, set: (v: number) => void, min: number, max: number, step: number) => (
    <label className="block text-sm font-medium">{label}
      <div className="mt-1 flex items-center gap-3">
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} className="flex-1 accent-brand-600" />
        <input type="number" min={min} step={step} value={value} onChange={(e) => set(Math.max(0, +e.target.value))} className="field w-32 py-2" />
      </div>
    </label>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5">
        {field("Loan amount ($)", amount, setAmount, 1000, 2000000, 1000)}
        {field("Interest rate (% per year)", rate, setRate, 0, 30, 0.1)}
        {field("Term (years)", years, setYears, 1, 40, 1)}
      </div>
      <div className="rounded-2xl bg-soft p-6">
        <p className="text-sm text-muted">Monthly payment</p>
        <p className="text-4xl font-bold text-brand-600">{money(emi)}</p>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-brand-200"><div className="h-full bg-brand-600" style={{ width: `${pct}%` }} /></div>
        <div className="mt-3 flex justify-between text-sm"><span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-brand-600" />Principal {money(amount)}</span><span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-brand-200" />Interest {money(interest)}</span></div>
        <p className="mt-5 border-t border-neutral-200 pt-4 text-sm">Total paid over {years} years: <b>{money(total)}</b></p>
      </div>
    </div>
  );
}
