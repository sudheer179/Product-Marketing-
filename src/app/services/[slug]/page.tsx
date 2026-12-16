import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHeader eyebrow="Service" title={s.title} intro={s.intro} />
      <section className="container-x mt-10 grid gap-5 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold">What is included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.includes.map((i) => (
              <li key={i} className="flex gap-2 text-sm"><span className="text-brand-600">✓</span>{i}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold">Good for</h2>
          <p className="mt-3 text-sm text-muted">{s.goodFor}</p>
          <Link href={`/contact?service=${s.slug}`} className="btn-primary mt-6 w-full">Discuss this service</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
