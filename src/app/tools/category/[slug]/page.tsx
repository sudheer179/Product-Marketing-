import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { categories, tools } from "@/lib/tools";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/tools/category/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = categories.find((x) => x.slug === slug);
  return c ? { title: `Free ${c.name} tools`, description: `Free online ${c.name} tools that run in your browser.` } : {};
}

export default async function CategoryPage(props: PageProps<"/tools/category/[slug]">) {
  const { slug } = await props.params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  const list = tools.filter((t) => t.category === c.name);
  return (
    <>
      <PageHeader eyebrow="Free tools" title={`${c.name} tools`} intro={list.length ? `Free ${c.name.toLowerCase()} tools that run in your browser.` : "Tools in this category are on the way."} />
      <section className="container-x mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card transition hover:border-brand-500">
            <h2 className="font-semibold">{t.name}</h2>
            <p className="mt-2 text-sm text-muted">{t.description}</p>
          </Link>
        ))}
      </section>
      <section className="container-x mt-10"><Link href="/tools" className="text-sm font-semibold text-brand-600">← All tools</Link></section>
    </>
  );
}
