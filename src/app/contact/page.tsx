import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.name}.` };

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk about your project." intro={`Send a message, call or WhatsApp ${site.contactName}. We reply within one working day.`} />
      <section className="container-x mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2"><Suspense fallback={<div className="card h-96" />}><ContactForm /></Suspense></div>
        <div className="space-y-4">
          {[["Email", site.email, `mailto:${site.email}`], ["Phone", site.phone, site.phoneHref], ["WhatsApp", "Chat with us", site.whatsapp]].map(([k, v, href]) => (
            <a key={k} href={href} className="card block p-5 transition hover:border-brand-500">
              <p className="text-xs text-muted">{k}</p>
              <p className="font-semibold">{v}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
