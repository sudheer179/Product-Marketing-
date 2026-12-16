"use client";
import { useSearchParams } from "next/navigation";
import { products, services } from "@/lib/site";
import { useSubmit } from "./useSubmit";

export default function ContactForm() {
  const { status, error, submit } = useSubmit();
  const params = useSearchParams();
  const requested = params.get("service");
  const defaultService = services.some((s) => s.slug === requested) ? requested! : "";
  const product = products.find((p) => p.slug === params.get("product"));
  if (status === "done")
    return <div className="card text-center"><p className="text-lg font-semibold">Thanks, we got your message.</p><p className="mt-2 text-sm text-muted">We reply within one working day.</p></div>;
  return (
    <form
      className="card space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit({ type: "contact", ...Object.fromEntries(new FormData(e.currentTarget)) });
      }}
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Name<input name="name" required className="field mt-1" /></label>
        <label className="text-sm font-medium">Email<input name="email" type="email" required className="field mt-1" /></label>
      </div>
      <label className="block text-sm font-medium">Phone or WhatsApp (optional)<input name="phone" className="field mt-1" /></label>
      <label className="block text-sm font-medium">
        Service
        <select name="service" key={defaultService} defaultValue={defaultService} className="field mt-1">
          <option value="">Not sure yet</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium">Message<textarea name="message" rows={5} required key={product?.slug} defaultValue={product ? `Please let me know when ${product.name} launches.` : ""} className="field mt-1" /></label>
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
