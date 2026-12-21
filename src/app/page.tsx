import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { faqs, process, services, site } from "@/lib/site";
import Icon, { ArrowUpRight } from "@/components/Icon";
import HomeToolFinder from "@/components/HomeToolFinder";
import HolidayEffects from "@/components/HolidayEffects";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const serviceArt: Record<string, string> = {
  "web-development": "/images/svc-web.svg",
  "whatsapp-automation": "/images/svc-whatsapp.svg",
  "seo-and-care": "/images/svc-seo.svg",
  "marketing-growth": "/images/svc-marketing.svg",
};

const features = [
  {
    kicker: "Free diagram & flowchart maker",
    name: "FlowCanvas",
    body: ["Draw flowcharts, mind maps, UML and system diagrams right in your browser. Begin from a template or a blank page, keep your work on your device and share it as an editable file or an image."],
    byline: true,
    primary: { label: "Explore FlowCanvas", href: "/projects/flowcanvas" },
    secondary: { label: "Start creating", href: "/apps/flowcanvas" },
    shot: "/images/shots/flowcanvas.jpg",
    alt: "FlowCanvas editor with a web application architecture diagram",
  },
  {
    kicker: "Free SEO workspace",
    name: "SearchDesk",
    body: ["SearchDesk is a free SEO desk for site owners and freelancers. Score each page against seven checks, preview how it looks in Google, track fixes by priority and print a tidy report for your client or team."],
    byline: false,
    primary: { label: "Open SearchDesk", href: "/apps/searchdesk" },
    shot: "/images/shots/searchdesk.jpg",
    alt: "SearchDesk page scores, search preview and fix list",
  },
  {
    kicker: `New from ${site.shortName}`,
    name: `${site.shortName} SignQR`,
    body: [
      "Create printable QR signs for payments, Google reviews, WhatsApp, Wi-Fi and more.",
      "Pick what the scan should do, choose a design, check the live preview and print a ready-to-use PDF or download a PNG.",
    ],
    byline: false,
    primary: { label: "Make a QR sign", href: "/apps/signqr" },
    shot: "/images/shots/signqr.jpg",
    alt: "SignQR editor with a live print preview of a QR sign",
  },
];

const strip = [
  { name: `${site.shortName} Tools`, sub: "Online utilities", href: "/tools", shot: "/images/shots/tools.jpg", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { name: "InterviewMate AI", sub: "Interview practice", href: "/projects/interviewmate-ai", shot: "/images/shots/interviewmate.jpg", icon: "M16 11a4 4 0 1 0-8 0M3 20a7 7 0 0 1 9-6.7M17 14l2 2 3-3M12 7a3 3 0 1 0 0-.1" },
  { name: "WhatsApp Bulk Sender", sub: "Customer messaging", href: "/projects/whatsapp-bulk-sender", shot: "/images/shots/whatsapp.jpg", icon: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" },
  { name: "Wedding Biodata Maker", sub: "Document creation", href: "/apps/biodata", shot: "/images/shots/biodata.jpg", icon: "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h4" },
];

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <HolidayEffects />
      {/* Hero */}
      <section className="container-x grid items-center gap-14 overflow-x-clip pt-12 pb-16 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:overflow-visible">
        <div className="hero-in">
          <p className="kicker flex items-center gap-2.5 text-ink/70">
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-brand-600 ring-4 ring-brand-100" />
            {site.name}
          </p>
          <h1 className="mt-5 text-[3rem] font-bold leading-[0.98] text-ink sm:text-7xl lg:text-[5.2rem]">
            Crafting Digital Products
            <span className="mt-2 block font-serif text-[0.92em] font-normal italic leading-[1.02] tracking-[-0.01em] text-brand-700">That Help Businesses Grow.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            We design websites, automate customer conversations and build free online tools that make everyday work simpler, help businesses win more customers and grow online faster.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary px-5 py-3.5 text-[15px] ">Explore Our Products <ArrowUpRight /></Link>
            <Link href="/tools" className="btn-ghost px-5 py-3.5 text-[15px] ">Explore Free Tools <ArrowUpRight /></Link>
          </div>
        </div>

        <div className="relative animate-[fade-up_1s_.2s_cubic-bezier(.2,.7,.2,1)_both]">
          <div aria-hidden className="absolute -inset-10 rounded-[48px] bg-[radial-gradient(closest-side,rgba(224,24,45,0.22),transparent)] blur-2xl" />
          <div className="group/hero float-slow relative overflow-hidden rounded-[28px] border border-white shadow-[0_30px_80px_-30px_rgba(92,7,20,0.45)]">
            <Image src="/images/hero.svg" alt="Laptop and phone showing a sales dashboard on a sunlit desk" width={800} height={720} priority className="h-auto w-full transition duration-700 group-hover/hero:scale-[1.04]" />
            <Link href="/plan" className="group absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-night-900/80 p-3 pr-3 text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-night-900/95 sm:inset-x-4 sm:bottom-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10">
                <Icon d="M4 5h16v14H4zM4 9h16" className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Start with a brief</span>
                <span className="block truncate text-xs text-white/70">Sketch your first pages, audience and main goal.</span>
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-200 text-brand-900 transition group-hover:bg-white">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Service chips */}
      <section className="container-x">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} data-reveal style={delay(i * 70)} className="group flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-4 text-sm font-semibold text-brand-900 transition hover:-translate-y-1 hover:border-brand-200 hover:bg-brand-50 hover:shadow-[0_12px_28px_-16px_rgba(92,7,20,0.45)]">
              <Icon d={s.icon} className="h-[18px] w-[18px] text-brand-600" />
              <span className="flex-1">{s.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-brand-600" />
            </Link>
          ))}
        </div>
        <hr className="mt-12 border-neutral-300/80" />
      </section>

      {/* Services */}
      <section className="container-x py-20">
        <div data-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="kicker">Services</p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-[3.3rem]">Websites, search and growth services</h2>
          </div>
          <Link href="/services" className="btn-ghost shrink-0 px-5 py-3">See all services <ArrowUpRight /></Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.slug} data-reveal style={delay(i * 90)} className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(92,7,20,0.35)]">
              <div className="aspect-[600/380] overflow-hidden">
                <Image src={serviceArt[s.slug]} alt="" width={600} height={380} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.08]" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[1.75rem] font-bold leading-[1.05]">{s.title}</h3>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{s.short}</p>
                <Link href={`/contact?service=${s.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 decoration-2 hover:text-brand-600 hover:underline">
                  Discuss this service <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Products band */}
      <section className="noise-dark py-24 text-white">
        <div className="container-x">
          <div data-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="kicker text-brand-200">Built by {site.shortName}</p>
              <h2 className="mt-3 text-4xl font-bold leading-[1.02] sm:text-[3.6rem]">Products you can try today.</h2>
            </div>
            <Link href="/projects" className="btn-outline-light shrink-0 px-5 py-3">See all projects <ArrowUpRight /></Link>
          </div>

          <div className="mt-12 space-y-5">
            {features.map((f) => (
              <article key={f.name} data-reveal className="grid items-center gap-10 group/card rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.07] sm:p-10 lg:grid-cols-[1fr_1.3fr]">
                <div>
                  <p className="kicker text-brand-200">{f.kicker}</p>
                  <h3 className="mt-3 text-4xl font-bold leading-[1.02] sm:text-5xl">{f.name}</h3>
                  {f.body.map((b) => (
                    <p key={b} className="mt-5 text-[17px] leading-relaxed text-white/80">{b}</p>
                  ))}
                  {f.byline && <p className="mt-5 text-white/70">By {site.shortName} · No login required</p>}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={f.primary.href} className="btn-primary px-5 py-3.5 text-[15px]">{f.primary.label} <ArrowUpRight /></Link>
                    {f.secondary && <Link href={f.secondary.href} className="btn-outline-light px-5 py-3.5 text-[15px]">{f.secondary.label} <ArrowUpRight /></Link>}
                  </div>
                </div>
                <Link href={f.secondary?.href ?? f.primary.href} className="group block overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
                  <Image src={f.shot} alt={f.alt} width={1200} height={720} className="h-auto w-full transition duration-700 group-hover:scale-[1.05]" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strip.map((s, i) => (
              <Link key={s.name} href={s.href} data-reveal style={delay(i * 80)} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]">
                <div className="aspect-[16/10] overflow-hidden bg-white">
                  <Image src={s.shot} alt="" width={640} height={400} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.08]" />
                </div>
                <div className="flex items-start gap-3 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10"><Icon d={s.icon} className="h-[18px] w-[18px]" /></span>
                  <span className="flex-1">
                    <span className="block font-display text-xl font-semibold leading-tight">{s.name}</span>
                    <span className="mt-1 block text-sm text-white/65">{s.sub}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-3.5 w-3.5 text-white/70 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Free tools */}
      <section className="container-x grid gap-12 pt-24 pb-20 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="kicker">Free online tools</p>
          <h2 className="mt-3 text-5xl font-bold leading-[1] sm:text-[3.8rem]">Find a tool<br />for the task.</h2>
          <p className="mt-5 max-w-md text-muted">Search by what you want to do or the file you have, or browse PDF, image, SQL and other categories.</p>
          <Link href="/tools" className="btn-ghost mt-8 px-5 py-3.5">Browse the tool library <ArrowUpRight /></Link>
        </div>
        <div data-reveal style={delay(120)}>
          <HomeToolFinder />
        </div>
      </section>

      <div className="container-x"><hr className="border-neutral-300/80" /></div>

      {/* Process */}
      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="kicker">Project process</p>
          <h2 className="mt-3 text-5xl font-bold leading-[1] sm:text-[3.8rem]">From a brief to a tested release.</h2>
          <p className="mt-5 max-w-md text-muted">
            Use the <Link href="/plan" className="underline underline-offset-4 hover:text-brand-600">project planner</Link> or read our{" "}
            <Link href="/guides/how-to-write-a-website-brief" className="underline underline-offset-4 hover:text-brand-600">worked example of a website brief</Link>.
          </p>
        </div>
        <ol>
          {process.map((p, i) => (
            <li key={p.step} data-reveal style={delay(i * 110)} className="group flex gap-5 border-t border-neutral-300/80 py-6 last:border-b-0">
              <span className="pt-2 text-xs font-semibold text-muted">{p.step}</span>
              <div>
                <h3 className="text-[1.75rem] font-bold leading-tight transition group-hover:text-brand-700">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="container-x"><hr className="border-neutral-300/80" /></div>

      {/* FAQ */}
      <section className="container-x grid gap-10 pt-20 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="kicker">Before you begin</p>
          <h2 className="mt-3 text-5xl font-bold leading-[1] sm:text-[3.6rem]">Common questions</h2>
        </div>
        <div data-reveal style={delay(120)} className="border-t border-neutral-300/80">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-neutral-300/80">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-4 font-semibold transition hover:pl-1 hover:text-brand-600 [&::-webkit-details-marker]:hidden">
                <span className="text-[10px] transition group-open:rotate-90">▶</span>
                {f.q}
              </summary>
              <p className="pb-5 pl-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
