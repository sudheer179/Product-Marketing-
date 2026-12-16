import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const g = guides.find((x) => x.slug === slug);
  return g ? { title: g.title, description: g.summary, openGraph: { type: "article" } } : {};
}

export default async function GuidePage(props: PageProps<"/guides/[slug]">) {
  const { slug } = await props.params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary, datePublished: g.date, author: { "@type": "Organization", name: site.name } };
  return (
    <>
      <article className="container-x max-w-3xl pt-14">
        <Link href="/guides" className="text-sm font-semibold text-brand-600">← All guides</Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{g.title}</h1>
        <p className="mt-3 text-sm text-muted">{g.minutes} min read</p>
        <div className="mt-8 space-y-5 text-[17px] leading-relaxed">
          {g.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2 className="mb-2 mt-8 text-xl font-semibold">{b.h}</h2>}
              {b.p && <p className="text-neutral-700">{b.p}</p>}
              {b.list && <ul className="mt-2 list-disc space-y-1 pl-6 text-neutral-700 marker:text-brand-600">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          ))}
        </div>
      </article>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
