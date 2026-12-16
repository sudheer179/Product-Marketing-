import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { guides } from "@/lib/guides";

export const metadata: Metadata = { title: "Guides", description: "Practical guides on websites, WhatsApp and SEO for small businesses." };

export default function Guides() {
  return (
    <>
      <PageHeader eyebrow="Guides" title="Practical guides for growing online." intro="Short, plain-English guides on planning websites, WhatsApp and search." />
      <section className="container-x mt-10 grid gap-5 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card flex flex-col transition hover:border-brand-500">
            <p className="text-xs text-muted">{g.minutes} min read</p>
            <h2 className="mt-2 text-lg font-semibold">{g.title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted">{g.summary}</p>
            <span className="mt-5 text-sm font-semibold text-brand-600">Read guide →</span>
          </Link>
        ))}
      </section>
    </>
  );
}
