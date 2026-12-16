import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { products } from "@/lib/site";

export const metadata: Metadata = { title: "Projects", description: "Our products and selected client work." };

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Products we build and work we're proud of." intro="Our own products are free to try. Client case studies will be added here as they launch." />
      <section className="container-x mt-10 grid gap-5 md:grid-cols-3">
        {products.map((p) => (
          <div key={p.name} className="card">
            {p.tag && <span className="mb-4 inline-block rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{p.tag}</span>}
            <h2 className=" text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 text-sm text-muted">{p.description}</p>
            <p className="mt-5 text-sm font-semibold text-brand-600">{p.cta}</p>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
