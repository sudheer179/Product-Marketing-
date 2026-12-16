"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, tools } from "@/lib/tools";

export default function ToolSearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tools.filter((t) => (!cat || t.category === cat) && (!s || [t.name, t.description, t.category, ...t.keywords].join(" ").toLowerCase().includes(s)));
  }, [q, cat]);
  return (
    <div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What do you want to do? e.g. compress image, format JSON" aria-label="Search tools" className="field py-4 text-base" />
      <div className="mt-4 flex flex-wrap gap-2">
        {[{ name: "", label: "All" }, ...categories.filter((c) => c.count).map((c) => ({ name: c.name, label: c.name }))].map((c) => (
          <button key={c.label} onClick={() => setCat(c.name)} aria-pressed={cat === c.name} className={`rounded-full border px-3 py-1.5 text-sm transition ${cat === c.name ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300 bg-white hover:border-brand-500"}`}>{c.label}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card transition hover:border-brand-500">
            <p className="text-xs font-semibold text-brand-600">{t.category}</p>
            <h2 className="mt-1 font-semibold">{t.name}</h2>
            <p className="mt-2 text-sm text-muted">{t.description}</p>
          </Link>
        ))}
        {results.length === 0 && <p className="text-muted">No tool matches that yet. <Link href="/contact" className="text-brand-600 underline">Suggest one</Link>.</p>}
      </div>
    </div>
  );
}
