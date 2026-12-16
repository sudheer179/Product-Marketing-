"use client";
import Link from "next/link";
import { setConsent, useConsent } from "./consent";

export default function CookieBanner() {
  const choice = useConsent();
  if (choice !== null) return null;
  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
      <p className="text-sm text-muted">
        We use essential storage to run this site and, only if you allow it, privacy-friendly analytics to see which pages help visitors. See our <Link href="/privacy" className="text-brand-600 underline">privacy policy</Link>.
      </p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setConsent("essential")} className="btn-ghost py-2">Reject optional</button>
        <button onClick={() => setConsent("all")} className="btn-primary py-2">Allow all</button>
      </div>
    </div>
  );
}
