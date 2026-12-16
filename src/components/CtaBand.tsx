import Link from "next/link";
import { site } from "@/lib/site";

export default function CtaBand({ title = "Bring us the work you want to do better." }: { title?: string }) {
  return (
    <section className="container-x mt-24">
      <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-8 py-14 text-center text-white sm:px-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">Tell us what you need in a few minutes. We reply within one working day with next steps.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/plan" className="btn bg-white text-brand-700 hover:bg-brand-50">Plan a project</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn border border-white/40 text-white hover:bg-white/10">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
