import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ToolRunner from "@/components/tools/ToolRunner";
import { categorySlug, tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata(props: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const t = tools.find((x) => x.slug === slug);
  return t ? { title: `${t.name}: free online tool`, description: t.description } : {};
}

export default async function ToolPage(props: PageProps<"/tools/[slug]">) {
  const { slug } = await props.params;
  const t = tools.find((x) => x.slug === slug);
  if (!t) notFound();
  const related = tools.filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 3);
  return (
    <>
      <section className="container-x pt-12">
        <nav className="text-sm text-muted"><Link href="/tools" className="hover:text-brand-600">Free tools</Link> / <Link href={`/tools/category/${categorySlug(t.category)}`} className="hover:text-brand-600">{t.category}</Link></nav>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.name}</h1>
        <p className="mt-3 max-w-2xl text-muted">{t.description} Runs in your browser; nothing is uploaded.</p>
      </section>
      <section className="container-x mt-8"><div className="card"><ToolRunner slug={t.slug} /></div></section>
      {related.length > 0 && (
        <section className="container-x mt-12">
          <h2 className="text-lg font-semibold">Related tools</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((r) => <Link key={r.slug} href={`/tools/${r.slug}`} className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold hover:border-brand-500">{r.name}</Link>)}
          </div>
        </section>
      )}
    </>
  );
}
