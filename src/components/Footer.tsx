import Link from "next/link";
import { services, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  const cols = [
    { title: "Company", links: [["About us", "/about"], ["Products", "/projects"], ["Free tools", "/tools"], ["Guides", "/guides"], ["Plan a project", "/plan"], ["Contact", "/contact"]] },
    { title: "Services", links: services.map((s) => [s.title, `/services/${s.slug}`]) },
    { title: "Legal", links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Disclaimer", "/disclaimer"]] },
  ];
  return (
    <footer className="mt-24 border-t border-neutral-200 bg-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">{site.tagline}</p>
          <div className="mt-4 space-y-1 text-sm">
            <a href={`mailto:${site.email}`} className="block hover:text-brand-600">{site.email}</a>
            <a href={site.phoneHref} className="block hover:text-brand-600">{site.phone}</a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold">{c.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {c.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-brand-600">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-neutral-100 py-6 text-center text-xs text-muted">
        © {site.copyrightYear} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
