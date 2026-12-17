"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { tools } from "@/lib/tools";
import { ArrowUpRight } from "./Icon";

const quick = ["merge-pdf", "image-compressor", "json-formatter"];

export default function HomeToolFinder() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return quick.map((slug) => tools.find((t) => t.slug === slug)!).filter(Boolean);
    return tools.filter((t) => [t.name, t.description, t.category, ...t.keywords].join(" ").toLowerCase().includes(s)).slice(0, 5);
  }, [q]);
  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Find a tool</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a tool, e.g. PDF or JSON" className="w-full rounded-xl border border-neutral-300 bg-white py-3.5 pl-11 pr-4 text-base outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100" />
      </label>
      <ul className="mt-4">
        {list.map((t) => (
          <li key={t.slug} className="border-b border-neutral-300/80">
            <Link href={`/tools/${t.slug}`} className="group flex items-center justify-between py-3.5 font-semibold transition-[color,padding] hover:pl-2 hover:text-brand-600">
              <span className="underline-offset-4 decoration-2 decoration-brand-300 group-hover:underline">{t.name}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </li>
        ))}
        {list.length === 0 && (
          <li className="py-3.5 text-muted">No match yet. <Link href="/tools" className="font-semibold text-brand-600 underline">Browse all tools</Link></li>
        )}
      </ul>
    </div>
  );
}
