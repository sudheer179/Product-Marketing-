import Link from "next/link";
import { site } from "@/lib/site";
import LogoMark from "./LogoMark";

export default function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label={`Sudheer's ${site.shortName} home`}>
      <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className={`text-[9.5px] font-bold uppercase tracking-[0.32em] ${dark ? "text-brand-200" : "text-brand-600"}`}>Sudheer&rsquo;s</span>
        <span className={`relative mt-1 text-[21px] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
          Brightlane
          <svg viewBox="0 0 120 8" className="absolute -bottom-2 left-0 h-2 w-full" preserveAspectRatio="none" aria-hidden>
            <path d="M2 5C40 1 80 1 118 4" stroke="#e0182d" strokeWidth="2.4" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
