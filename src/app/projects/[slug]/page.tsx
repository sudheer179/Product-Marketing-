import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { products } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = products.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHeader eyebrow={p.liveHref ? "Available now" : "In development"} title={p.name} intro={p.description} />
      <section className="container-x mt-8 grid gap-5 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold">Features</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><span className="text-brand-600">✓</span>{f}</li>)}
          </ul>
          <h2 className="mt-8 text-lg font-semibold">Who it’s for</h2>
          <p className="mt-2 text-sm text-muted">{p.audience}</p>
        </div>
        <div className="card">
          {p.liveHref ? (
            <>
              <p className="text-sm text-muted">Free to use, no sign-up.</p>
              <Link href={p.liveHref} className="btn-primary mt-4 w-full">{p.cta}</Link>
            </>
          ) : (
            <>
              <p className="text-sm text-muted">We’re building this now. Leave your details and we’ll tell you when it launches.</p>
              <Link href={`/contact?product=${p.slug}`} className="btn-primary mt-4 w-full">Get notified</Link>
            </>
          )}
          <Link href="/projects" className="mt-4 block text-center text-sm font-semibold text-brand-600">← All products</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
