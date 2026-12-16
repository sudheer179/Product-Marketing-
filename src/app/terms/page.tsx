import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use" };

// TODO: replace this placeholder with text reviewed for your business.
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of use" intro="Last updated: December 2026" />
      <section className="container-x mt-6 max-w-3xl space-y-4 text-muted">
        <p>By using this website and its free tools you agree to use them lawfully. The tools are provided as is, without warranty. Project work is covered by a separate written agreement.</p>
        <p>Questions? Email us at <a className="text-brand-600 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}
