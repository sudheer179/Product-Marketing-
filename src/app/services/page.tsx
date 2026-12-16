import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Services", description: "Websites, WhatsApp automation, technical SEO and marketing services." };

export default function Services() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Everything you need to be found and contacted online." intro="Pick one service or combine them. Every project starts with a short brief and a fixed first release." />
      <section className="container-x mt-10 grid gap-5 sm:grid-cols-2">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="card transition hover:border-brand-500">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon d={s.icon} /></span>
            <h2 className="mt-5 text-xl font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm text-muted">{s.short}</p>
            <p className="mt-4 text-sm font-semibold text-brand-600">See details →</p>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
