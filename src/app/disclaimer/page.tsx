import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer" };

// TODO: replace this placeholder with text reviewed for your business.
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Disclaimer" intro="Last updated: December 2026" />
      <section className="container-x mt-6 max-w-3xl space-y-4 text-muted">
        <p>Information on this site is general and may change. Results from free tools should be checked before you rely on them for important decisions.</p>
        <p>Questions? Email us at <a className="text-brand-600 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}
