"use client";
import { useState } from "react";

const money = (n: number) => (isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }) : "–");
const pct = (n: number) => (isFinite(n) ? `${n.toFixed(1)}%` : "–");

export default function ProfitMargin() {
  const [cost, setCost] = useState(40);
  const [price, setPrice] = useState(65);
  const [target, setTarget] = useState(35);
  const profit = price - cost;
  const stats = [["Profit", money(profit)], ["Margin", pct((profit / price) * 100)], ["Markup", pct((profit / cost) * 100)]];
  const num = (label: string, v: number, set: (n: number) => void) => (
    <label className="text-sm font-medium">{label}<input type="number" min={0} step="0.01" value={v} onChange={(e) => set(+e.target.value)} className="field mt-1" /></label>
  );
  return (
    <div className="space-y-8">
      <div>
        <div className="grid gap-4 sm:grid-cols-2">{num("Cost ($)", cost, setCost)}{num("Selling price ($)", price, setPrice)}</div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {stats.map(([k, v]) => <div key={k} className="rounded-xl bg-soft p-4"><p className="text-xs text-muted">{k}</p><p className={`text-2xl font-bold ${k === "Profit" && profit < 0 ? "text-brand-700" : ""}`}>{v}</p></div>)}
        </div>
      </div>
      <div className="border-t border-neutral-200 pt-6">
        <p className="font-semibold">What price gives me a target margin?</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {num("Target margin (%)", target, setTarget)}
          <div className="rounded-xl bg-brand-50 p-4"><p className="text-xs text-muted">Price needed</p><p className="text-2xl font-bold text-brand-700">{target < 100 ? money(cost / (1 - target / 100)) : "–"}</p></div>
        </div>
      </div>
    </div>
  );
}
