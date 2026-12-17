"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, products, site } from "@/lib/site";
import { categories } from "@/lib/tools";
import Icon, { ArrowUpRight, phoneIcon } from "./Icon";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = (href: string) =>
    `relative rounded-xl px-3 py-2 text-sm font-semibold transition after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-center after:rounded-full after:bg-gradient-to-r after:from-brand-500 after:to-brand-700 after:transition-transform after:duration-300 ${
      active(href) ? "bg-brand-50 text-brand-700 after:scale-x-100" : "text-ink after:scale-x-0 hover:bg-brand-50 hover:text-brand-700 hover:after:scale-x-100"
    }`;

  return (
    <header className={`sticky top-0 z-40 transition-[background,box-shadow] duration-300 ${scrolled ? "bg-white/70 shadow-[0_8px_30px_-12px_rgba(60,10,20,0.18)] backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-x flex h-[84px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 rounded-2xl border border-neutral-200/80 bg-white/80 p-1.5 shadow-[0_6px_24px_-10px_rgba(60,10,20,0.25)] backdrop-blur lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={link(item.href)}>{item.label}</Link>
          ))}
          <div className="group relative">
            <Link href="/projects" className={`${link("/products-menu")} inline-flex items-center gap-1 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:after:scale-x-100 group-has-[:focus-visible]:bg-brand-50 group-has-[:focus-visible]:text-brand-700`}>
              Products
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 transition group-hover:rotate-180" fill="currentColor" aria-hidden><path d="M5.5 7.5L10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[600px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
                <div>
                  <p className="kicker">Free tools</p>
                  <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
                    {categories.map((c) => (
                      <li key={c.slug}><Link href={`/tools/category/${c.slug}`} className="block rounded-lg px-2 py-1.5 hover:bg-brand-50 hover:text-brand-700">{c.name}</Link></li>
                    ))}
                  </ul>
                  <Link href="/tools" className="mt-3 inline-flex items-center gap-1 px-2 text-sm font-semibold text-brand-600">View all free tools <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
                <div>
                  <p className="kicker">Products</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    {products.map((p) => (
                      <li key={p.slug}><Link href={`/projects/${p.slug}`} className="block rounded-lg px-2 py-1.5 hover:bg-brand-50 hover:text-brand-700">{p.name}</Link></li>
                    ))}
                  </ul>
                  <Link href="/projects" className="mt-3 inline-flex items-center gap-1 px-2 text-sm font-semibold text-brand-600">Explore all products <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </div>
            </div>
          </div>
          <Link href="/contact" className={link("/contact")}>Contact</Link>
          <Link href="/plan" className="ml-1 inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3.5 py-2 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:bg-brand-100 hover:shadow-[0_10px_24px_-12px_rgba(200,16,46,0.45)]">
            Plan a project <ArrowUpRight />
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="hidden h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-brand-600 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 hover:shadow-[0_10px_24px_-12px_rgba(200,16,46,0.45)] sm:grid">
            <Icon d={phoneIcon} className="h-[18px] w-[18px]" />
          </a>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-neutral-200 bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {[...nav, { label: "Products", href: "/projects" }, { label: "Free tools", href: "/tools" }, { label: "Guides", href: "/guides" }, { label: "Contact", href: "/contact" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`rounded-lg px-3 py-2 font-medium ${active(item.href) ? "bg-brand-50 text-brand-700" : "hover:bg-brand-50"}`}>
                {item.label}
              </Link>
            ))}
            <Link href="/plan" onClick={() => setOpen(false)} className="btn-primary mt-2">Plan a project <ArrowUpRight /></Link>
          </div>
        </div>
      )}
    </header>
  );
}
