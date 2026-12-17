"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import Icon, { chatIcon, phoneIcon } from "./Icon";
import LogoMark from "./LogoMark";

// Floating help button, bottom right. Opens a small panel of quick ways to reach us.
export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const items = [
    { label: "Plan a project", text: "Answer a few questions, get a first-release plan", href: "/plan", internal: true },
    { label: "WhatsApp us", text: "Usually replies within a working day", href: site.whatsapp },
    { label: "Email", text: site.email, href: `mailto:${site.email}` },
    { label: "Call", text: site.phone, href: site.phoneHref },
  ];
  // Keep the full-screen apps clear: the button would cover their own controls.
  if (pathname.startsWith("/apps/")) return null;
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div role="dialog" aria-label={`Talk to ${site.shortName}`} className="w-[310px] origin-bottom-right animate-[fade-up_.25s_ease-out] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl">
          <div className="noise-dark flex items-center gap-3 px-5 py-4 text-white">
            <LogoMark />
            <div>
              <p className="font-display text-base font-bold">Hi, I’m {site.contactName}</p>
              <p className="text-xs text-white/70">How can {site.shortName} help today?</p>
            </div>
          </div>
          <ul className="p-2">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon d={it.label === "Call" ? phoneIcon : chatIcon} className="h-4 w-4" /></span>
                  <span><span className="block text-sm font-semibold">{it.label}</span><span className="block text-xs text-muted">{it.text}</span></span>
                </>
              );
              const cls = "flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-brand-50";
              return (
                <li key={it.label}>
                  {it.internal ? <Link href={it.href} className={cls} onClick={() => setOpen(false)}>{inner}</Link> : <a href={it.href} className={cls} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noopener">{inner}</a>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close help" : `Talk to ${site.shortName}`}
        className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(200,16,46,.6)] ring-4 ring-brand-200/60 transition hover:-translate-y-0.5"
      >
        <Icon d={open ? "M6 6l12 12M18 6L6 18" : chatIcon} className="h-5 w-5" />
        {open ? "Close" : site.shortName}
      </button>
    </div>
  );
}
