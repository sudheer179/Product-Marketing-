import Link from "next/link";
import { products, site } from "@/lib/site";
import CookieSettingsButton from "./CookieSettingsButton";
import Icon, { ArrowUpRight, chatIcon, phoneIcon } from "./Icon";
import LogoMark from "./LogoMark";

export default function Footer() {
  const live = products.filter((p) => p.liveHref);
  const cols = [
    { title: "Company", links: [["About us", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Plan a project", "/plan"]] },
    { title: "Resources", links: [...live.slice(0, 3).map((p) => [p.name, p.liveHref as string]), ["Browse tools", "/tools"], ["Guides", "/guides"], ["Website brief guide", "/guides/how-to-write-a-website-brief"]] },
  ];
  return (
    <footer className="noise-dark relative mt-24 overflow-hidden text-white">
      <div className="container-x">
        <div data-reveal className="flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-4xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Bring us the work<br />you want to do better.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/plan" className="btn-primary px-5 py-3.5">Plan a project <ArrowUpRight /></Link>
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-outline-light px-5 py-3.5"><Icon d={chatIcon} className="h-4 w-4" /> WhatsApp us</a>
          </div>
        </div>
        <div className="grid gap-10 border-t border-white/10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-lg font-extrabold tracking-tight text-ink" aria-label={`${site.name} home`}>
              <LogoMark className="h-8 w-8" /> Bright<span className="-ml-2.5 text-brand-600">lane</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">Websites, technical SEO, WhatsApp Business and marketing for growing businesses, plus free tools anyone can use.</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-sans text-base font-semibold tracking-normal">{c.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {c.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="inline-block underline-offset-4 decoration-white/60 transition hover:translate-x-1 hover:text-white hover:underline">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-sans text-base font-semibold tracking-normal">Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><Link href="/contact" className="hover:text-white underline-offset-4 hover:underline">Contact us</Link></li>
              <li><a href={`mailto:${site.email}`} className="break-all hover:text-white underline-offset-4 hover:underline">{site.email}</a></li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20"><Icon d={phoneIcon} className="h-3.5 w-3.5" /></span>
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p aria-hidden className="outline-word select-none whitespace-nowrap text-center font-display text-[10.5vw] font-bold leading-none tracking-tight lg:text-[128px]">
          {site.name}
        </p>
        <div className="mt-8 border-t border-white/10 py-6 text-center text-sm text-white/75">
          <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-white underline-offset-4 hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:text-white underline-offset-4 hover:underline">Terms</Link>
            <Link href="/disclaimer" className="hover:text-white underline-offset-4 hover:underline">Disclaimer</Link>
            <CookieSettingsButton className="hover:text-white underline-offset-4 hover:underline" />
          </div>
        </div>
      </div>
    </footer>
  );
}
