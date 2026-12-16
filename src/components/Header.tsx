"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, products, services } from "@/lib/site";
import { categories } from "@/lib/tools";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) =>
            item.href === "/services" ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className={`rounded-full px-3 py-2 text-sm font-medium ${active(item.href) ? "text-brand-600" : "text-muted hover:text-ink"}`}>
                  {item.label} ▾
                </Link>
                <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="card p-2">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="block rounded-xl px-3 py-2 hover:bg-brand-50">
                        <span className="block text-sm font-semibold">{s.title}</span>
                        <span className="block text-xs text-muted">{s.short.split(".")[0]}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`rounded-full px-3 py-2 text-sm font-medium ${active(item.href) ? "text-brand-600" : "text-muted hover:text-ink"}`}>
                {item.label}
              </Link>
            ),
          )}
          <div className="group relative">
            <Link href="/projects" className="rounded-full px-3 py-2 text-sm font-medium text-muted hover:text-ink">Products ▾</Link>
            <div className="invisible absolute right-0 top-full w-[560px] pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="card grid grid-cols-2 gap-6 p-5">
                <div>
                  <p className="eyebrow">Free tools</p>
                  <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
                    {categories.map((c) => (
                      <li key={c.slug}><Link href={`/tools/category/${c.slug}`} className="block rounded-lg px-2 py-1.5 hover:bg-brand-50 hover:text-brand-700">{c.name}</Link></li>
                    ))}
                  </ul>
                  <Link href="/tools" className="mt-3 block px-2 text-sm font-semibold text-brand-600">View all free tools →</Link>
                </div>
                <div>
                  <p className="eyebrow">Products</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    {products.map((p) => (
                      <li key={p.slug}><Link href={`/projects/${p.slug}`} className="block rounded-lg px-2 py-1.5 hover:bg-brand-50 hover:text-brand-700">{p.name}</Link></li>
                    ))}
                  </ul>
                  <Link href="/projects" className="mt-3 block px-2 text-sm font-semibold text-brand-600">Explore all products →</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/contact" className="btn-ghost py-2">Contact</Link>
          <Link href="/plan" className="btn-primary py-2">Plan a project</Link>
        </div>
        <button className="rounded-lg p-2 md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-neutral-200 bg-white md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {[...nav, { label: "Free tools", href: "/tools" }, { label: "Contact", href: "/contact" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-medium hover:bg-brand-50">
                {item.label}
              </Link>
            ))}
            <Link href="/plan" onClick={() => setOpen(false)} className="btn-primary mt-2">Plan a project</Link>
          </div>
        </div>
      )}
    </header>
  );
}
