import Link from "next/link";
import type { Product } from "@/lib/site";

export default function ProductCard({ p, as: H = "h3" }: { p: Product; as?: "h2" | "h3" }) {
  return (
    <Link href={`/projects/${p.slug}`} className="card flex flex-col transition hover:border-brand-500">
      <div className="flex gap-2">
        {p.tag && <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{p.tag}</span>}
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.liveHref ? "bg-emerald-50 text-emerald-700" : "bg-neutral-100 text-muted"}`}>{p.liveHref ? "Available now" : "In development"}</span>
      </div>
      <H className="mt-4 text-lg font-semibold">{p.name}</H>
      <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
      <span className="mt-5 text-sm font-semibold text-brand-600">{p.liveHref ? p.cta : "Learn more"} →</span>
    </Link>
  );
}
