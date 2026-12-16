"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "cookie-consent";
const EVENT = "cookie-consent-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export default function CookieBanner() {
  const choice = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => "pending-server");
  if (choice !== null) return null;
  const choose = (value: "essential" | "all") => {
    localStorage.setItem(KEY, value);
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
      <p className="text-sm text-muted">
        We use essential cookies to run this site and optional ones for analytics. See our <Link href="/privacy" className="text-brand-600 underline">privacy policy</Link>.
      </p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => choose("essential")} className="btn-ghost py-2">Reject optional</button>
        <button onClick={() => choose("all")} className="btn-primary py-2">Allow all</button>
      </div>
    </div>
  );
}
