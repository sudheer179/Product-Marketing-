"use client";
import { useState } from "react";
import { CopyButton } from "./ui";

const fields = [
  ["source", "Source", "google, facebook, newsletter", true],
  ["medium", "Medium", "cpc, social, email", true],
  ["campaign", "Campaign", "winter_sale", true],
  ["term", "Term (optional)", "running shoes", false],
  ["content", "Content (optional)", "banner_a", false],
] as const;

export default function UtmBuilder() {
  const [url, setUrl] = useState("https://example.com/landing");
  const [v, setV] = useState<Record<string, string>>({ source: "", medium: "", campaign: "", term: "", content: "" });
  let result = "", error = "";
  try {
    const u = new URL(url);
    for (const [k] of fields) if (v[k].trim()) u.searchParams.set(`utm_${k}`, v[k].trim().toLowerCase().replace(/\s+/g, "_"));
    result = u.toString();
  } catch { error = "Enter a full link starting with https://"; }
  const missing = fields.filter(([k, , , req]) => req && !v[k].trim()).map(([, l]) => l);
  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium">Website link<input value={url} onChange={(e) => setUrl(e.target.value)} className="field mt-1" /></label>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([k, label, ph]) => (
          <label key={k} className="text-sm font-medium">{label}<input value={v[k]} placeholder={ph} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="field mt-1" /></label>
        ))}
      </div>
      <div className="rounded-xl bg-soft p-4">
        <p className="text-xs text-muted">Your tracked link</p>
        <p className="mt-1 break-all font-mono text-sm">{error || result}</p>
        {!error && missing.length > 0 && <p className="mt-2 text-xs text-brand-700">Recommended: add {missing.join(", ")}.</p>}
      </div>
      <CopyButton text={error ? "" : result} />
    </div>
  );
}
