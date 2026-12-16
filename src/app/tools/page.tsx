import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { featuredTools } from "@/lib/site";

export const metadata: Metadata = { title: "Free online tools", description: "Free, private tools that run in your browser." };

export default function Tools() {
  return (
    <>
      <PageHeader eyebrow="Free tools" title="Find a tool for the task." intro="Our free tool library is being built. These are the first tools on the way." />
      <section className="container-x mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredTools.map((t) => (
          <div key={t.name} className="card">
            <p className="text-xs text-muted">{t.category}</p>
            <h2 className="mt-1 font-semibold">{t.name}</h2>
            <p className="mt-3 text-xs font-semibold text-brand-600">Coming soon</p>
          </div>
        ))}
      </section>
    </>
  );
}
