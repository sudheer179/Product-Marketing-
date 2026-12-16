import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: `Who we are and how ${site.name} works.` };

const values = [
  { t: "Plain language", d: "No jargon. You always know what we are doing and why." },
  { t: "Small first releases", d: "We ship something useful fast, then improve it with real data." },
  { t: "Measured results", d: "We track enquiries and sales, not just traffic." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={`${site.name} builds digital products that solve real problems.`}
        intro="We are a small team of developers and marketers who help businesses get found online and turn visitors into customers. Alongside client work we build our own free tools and products." /* TODO: replace with your real story */
      />
      <section className="container-x mt-10 grid gap-5 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.t} className="card">
            <h3 className="text-lg font-semibold">{v.t}</h3>
            <p className="mt-2 text-sm text-muted">{v.d}</p>
          </div>
        ))}
      </section>
      <CtaBand title="Want to work with us?" />
    </>
  );
}
