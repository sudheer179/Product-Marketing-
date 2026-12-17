import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

// TODO: replace this placeholder with text reviewed for your business.
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" intro="Last updated: December 2026" />
      <section className="container-x mt-6 max-w-3xl space-y-4 text-muted">
        <p>We collect only what you send us through our forms (name, email, phone and message) and use it to reply to you. Contact and brief submissions are emailed to us through our email provider (Resend). If you click “Allow all”, we use Vercel Web Analytics, which counts page views without cookies or personal profiles; if you reject optional, it does not load. Our free tools process files in your browser and do not upload them. FlowCanvas loads the open-source draw.io editor from diagrams.net; your diagrams are kept in your browser.</p>
        <p>Questions? Email us at <a className="text-brand-600 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}
