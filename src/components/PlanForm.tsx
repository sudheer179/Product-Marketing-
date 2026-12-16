"use client";
import { useState } from "react";
import { useSubmit } from "./useSubmit";

const goals = ["Get more enquiries", "Sell online", "Show my work", "Automate WhatsApp replies", "Fix an existing site"];
const pageOptions = ["Home", "About", "Services", "Pricing", "Portfolio", "Blog", "Contact", "Booking", "Shop"];
const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $8,000", "$8,000+", "Not sure"];
const timelines = ["ASAP", "Within a month", "1–3 months", "Just exploring"];

export default function PlanForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ goal: "", audience: "", pages: [] as string[], budget: "", timeline: "", name: "", email: "", phone: "", notes: "" });
  const { status, error, submit } = useSubmit();
  const set = (k: keyof typeof data, v: string | string[]) => setData((d) => ({ ...d, [k]: v }));
  const steps = ["Goal", "Pages", "Budget", "Contact"];
  const canNext = [data.goal && data.audience, data.pages.length > 0, data.budget && data.timeline, true][step];

  if (status === "done")
    return <div className="card text-center"><p className="text-lg font-semibold">Brief received. Thank you!</p><p className="mt-2 text-sm text-muted">We will reply within one working day with a suggested first release and price.</p></div>;

  const Chip = ({ value, selected, onClick }: { value: string; selected: boolean; onClick: () => void }) => (
    <button type="button" onClick={onClick} aria-pressed={selected} className={`rounded-full border px-4 py-2 text-sm transition ${selected ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300 bg-white hover:border-brand-500"}`}>{value}</button>
  );

  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 3) setStep(step + 1);
        else submit({ type: "brief", ...data });
      }}
    >
      <ol className="mb-8 flex gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-brand-600" : "bg-neutral-200"}`} />
            <p className={`mt-2 text-xs ${i === step ? "font-semibold text-ink" : "text-muted"}`}>{i + 1}. {s}</p>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-6">
          <div>
            <p className="font-semibold">What should the website do first?</p>
            <div className="mt-3 flex flex-wrap gap-2">{goals.map((g) => <Chip key={g} value={g} selected={data.goal === g} onClick={() => set("goal", g)} />)}</div>
          </div>
          <label className="block font-semibold">Who is it for?
            <input value={data.audience} onChange={(e) => set("audience", e.target.value)} placeholder="e.g. families looking for a local dentist" className="field mt-2 font-normal" />
          </label>
        </div>
      )}
      {step === 1 && (
        <div>
          <p className="font-semibold">Which pages do you need first?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pageOptions.map((p) => (
              <Chip key={p} value={p} selected={data.pages.includes(p)} onClick={() => set("pages", data.pages.includes(p) ? data.pages.filter((x) => x !== p) : [...data.pages, p])} />
            ))}
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-6">
          <div><p className="font-semibold">Budget</p><div className="mt-3 flex flex-wrap gap-2">{budgets.map((b) => <Chip key={b} value={b} selected={data.budget === b} onClick={() => set("budget", b)} />)}</div></div>
          <div><p className="font-semibold">Timeline</p><div className="mt-3 flex flex-wrap gap-2">{timelines.map((t) => <Chip key={t} value={t} selected={data.timeline === t} onClick={() => set("timeline", t)} />)}</div></div>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Name<input required value={data.name} onChange={(e) => set("name", e.target.value)} className="field mt-1" /></label>
            <label className="text-sm font-medium">Email<input required type="email" value={data.email} onChange={(e) => set("email", e.target.value)} className="field mt-1" /></label>
          </div>
          <label className="block text-sm font-medium">Phone or WhatsApp (optional)<input value={data.phone} onChange={(e) => set("phone", e.target.value)} className="field mt-1" /></label>
          <label className="block text-sm font-medium">Anything else? (optional)<textarea rows={4} value={data.notes} onChange={(e) => set("notes", e.target.value)} className="field mt-1" /></label>
          {error && <p className="text-sm text-rose-600">{error}</p>}
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <button type="button" onClick={() => setStep(step - 1)} className={`btn-ghost ${step === 0 ? "invisible" : ""}`}>Back</button>
        <button disabled={!canNext || status === "sending"} className="btn-primary disabled:opacity-50">
          {step < 3 ? "Next" : status === "sending" ? "Sending…" : "Send brief"}
        </button>
      </div>
    </form>
  );
}
