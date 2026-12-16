import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ToolSearch from "@/components/ToolSearch";
import { categories } from "@/lib/tools";

export const metadata: Metadata = { title: "Free online tools", description: "Free, private tools that run in your browser: PDF, image, developer, text, calculators and more." };

export default function Tools() {
  return (
    <>
      <PageHeader eyebrow="Free tools" title="Find a tool for the task." intro="Free and private. Every tool runs in your browser, needs no account and never uploads your files." />
      <section className="container-x mt-8"><ToolSearch /></section>
      <section className="container-x mt-16">
        <h2 className="text-xl font-semibold">Browse by category</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} href={`/tools/category/${c.slug}`} className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold hover:border-brand-500">
              {c.name}<span className="text-xs font-normal text-muted">{c.count ? `${c.count} tool${c.count > 1 ? "s" : ""}` : "Soon"}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
