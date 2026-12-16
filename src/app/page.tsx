import Link from "next/link";
import { faqs, process, products, services } from "@/lib/site";
import { categories, tools } from "@/lib/tools";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand-100 via-white to-brand-50 blur-2xl" />
      <div className="relative card p-5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[["Enquiries", "128", "+24%"], ["Visitors", "9.4k", "+11%"], ["Speed", "98", "/100"]].map(([k, v, d]) => (
            <div key={k} className="rounded-xl bg-soft p-3">
              <p className="text-[11px] text-muted">{k}</p>
              <p className="text-lg font-bold">{v}</p>
              <p className="text-[11px] font-semibold text-emerald-600">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex h-28 items-end gap-2 rounded-xl bg-soft p-3">
          {[40, 55, 35, 70, 60, 85, 75, 95].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-brand-500/80" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">✓</span>
          New WhatsApp enquiry from your website
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-14 overflow-x-clip pt-16 pb-10 sm:pt-24 lg:grid-cols-2">
        <div className="fade-up">
          <p className="eyebrow">Digital studio for growing businesses</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Websites and tools <span className="text-brand-600">that bring in real enquiries.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            We design websites, automate WhatsApp follow-ups and build free tools people actually use, so your business is easier to find and easier to contact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="btn-primary">Explore our services</Link>
            <Link href="/tools" className="btn-ghost">Try free tools</Link>
          </div>
        </div>
        <HeroVisual />
      </section>

      {/* Brief strip */}
      <section className="container-x">
        <Link href="/plan" className="card flex flex-col items-start justify-between gap-4 transition hover:border-brand-500 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold">Start with a short brief</p>
            <p className="text-sm text-muted">Define your first pages, your audience and the one action that matters. Takes about 3 minutes.</p>
          </div>
          <span className="btn-primary shrink-0 py-2">Start the brief →</span>
        </Link>
      </section>

      {/* Services */}
      <section className="container-x mt-24">
        <p className="eyebrow">Services</p>
        <h2 className="h2 mt-2">Website, search and growth services</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.slug} className="card flex flex-col">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon d={s.icon} /></span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{s.short}</p>
              <div className="mt-5 flex gap-3 text-sm font-semibold">
                <Link href={`/services/${s.slug}`} className="text-brand-600 hover:underline">Learn more</Link>
                <Link href={`/contact?service=${s.slug}`} className="text-ink hover:text-brand-600">Discuss this service →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mt-24 bg-soft py-20">
        <div className="container-x">
          <p className="eyebrow">Products</p>
          <h2 className="h2 mt-2">Products you can try today.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.filter((p) => p.featured).map((p) => (
              <div key={p.name} className="card flex flex-col">
                <span className="w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{p.tag}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
                <Link href="/projects" className="mt-5 text-sm font-semibold text-brand-600 hover:underline">{p.cta} →</Link>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {products.filter((p) => !p.featured).map((p) => (
              <Link key={p.name} href="/projects" className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold transition hover:border-brand-500">
                {p.name}<span className="text-brand-600">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="container-x mt-20">
        <div className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Free online tools</p>
            <h2 className="h2 mt-2">Find a tool for the task.</h2>
            <p className="mt-3 text-muted">Quick, private tools that run in your browser. No sign-up and no uploads.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link key={c.slug} href={`/tools/category/${c.slug}`} className="rounded-full border border-neutral-200 px-3 py-1 text-sm text-muted hover:border-brand-500 hover:text-brand-600">{c.name}</Link>
              ))}
            </div>
            <Link href="/tools" className="btn-primary mt-8">Browse the tool library</Link>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="block rounded-xl bg-soft p-4 transition hover:bg-brand-50">
                  <p className="text-xs text-muted">{t.category}</p>
                  <p className="font-semibold">{t.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="container-x mt-24">
        <p className="eyebrow">How we work</p>
        <h2 className="h2 mt-2">From a brief to a tested release.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {process.map((p) => (
            <div key={p.step} className="card">
              <p className="text-3xl font-bold text-brand-500/40">{p.step}</p>
              <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x mt-24 grid gap-10 lg:grid-cols-3">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-2">Common questions</h2>
        </div>
        <div className="space-y-3 lg:col-span-2">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}
                <span className="text-brand-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
