import Link from "next/link";
import { site } from "@/lib/site";
import LogoMark from "./LogoMark";

export default function Logo() {
  const name = site.shortName;
  const split = Math.ceil(name.length / 2);
  return (
    <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink" aria-label={`${site.name} home`}>
      <LogoMark />
      <span>
        {name.slice(0, split)}
        <span className="text-brand-600">{name.slice(split)}</span>
      </span>
    </Link>
  );
}
