"use client";
import { useState } from "react";
import { printArea } from "./printArea";
import { uid, useStored } from "./useStored";

type Row = { id: string; label: string; value: string };
type Section = { id: string; title: string; rows: Row[] };
type Data = { name: string; photo: string; heading: string; template: "classic" | "traditional" | "modern"; sections: Section[] };

const r = (label: string, value = ""): Row => ({ id: uid(), label, value });
const initial = (): Data => ({
  name: "Priya Sharma",
  photo: "",
  heading: "|| Shree Ganeshaya Namah ||",
  template: "traditional",
  sections: [
    { id: uid(), title: "Personal details", rows: [r("Date of birth", "12 March 1998"), r("Time of birth", "6:45 AM"), r("Place of birth", "Hyderabad"), r("Height", "5' 4\""), r("Religion", "Hindu"), r("Caste / Community", ""), r("Gotra", ""), r("Rashi / Nakshatra", ""), r("Complexion", ""), r("Diet", "Vegetarian")] },
    { id: uid(), title: "Education & career", rows: [r("Education", "B.Tech, Computer Science"), r("Occupation", "Software Engineer"), r("Company", ""), r("Annual income", "")] },
    { id: uid(), title: "Family details", rows: [r("Father", "Mr. Rajesh Sharma (Business)"), r("Mother", "Mrs. Sunita Sharma (Homemaker)"), r("Siblings", "1 younger brother"), r("Native place", "")] },
    { id: uid(), title: "Contact", rows: [r("Contact person", ""), r("Phone", ""), r("Email", ""), r("Address", "")] },
  ],
});

const TEMPLATES = {
  classic: { label: "Classic", page: "bg-white", border: "border-[3px] border-neutral-800", title: "text-neutral-900", section: "text-neutral-900 border-b border-neutral-300", label_: "text-neutral-600", font: "font-serif", heading: "text-neutral-600" },
  traditional: { label: "Traditional", page: "bg-[#fffaf0]", border: "border-[6px] border-double border-[#b8860b]", title: "text-[#8b0000]", section: "text-white bg-[#8b0000] px-3 py-1 rounded", label_: "text-[#6b4f1d]", font: "font-serif", heading: "text-[#b8860b]" },
  modern: { label: "Modern", page: "bg-white", border: "border-t-[14px] border-brand-600", title: "text-ink", section: "text-brand-600 uppercase tracking-widest text-xs", label_: "text-muted", font: "font-sans", heading: "text-brand-600" },
} as const;

async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 500 / Math.max(bmp.width, bmp.height));
  const c = Object.assign(document.createElement("canvas"), { width: bmp.width * s, height: bmp.height * s });
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

export default function Biodata() {
  const [d, setD] = useStored<Data>("biodata-v1", initial);
  const [hideEmpty, setHideEmpty] = useState(true);
  const t = TEMPLATES[d.template];
  const setSection = (id: string, patch: (s: Section) => Section) => setD((x) => ({ ...x, sections: x.sections.map((s) => (s.id === id ? patch(s) : s)) }));
  const setRow = (sid: string, rid: string, patch: Partial<Row>) => setSection(sid, (s) => ({ ...s, rows: s.rows.map((row) => (row.id === rid ? { ...row, ...patch } : row)) }));
  const inp = "w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

  return (
    <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_auto]">
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold">Biodata <span className="text-brand-600">Maker</span></h1>
          <p className="text-sm text-muted">Fill in the details, pick a design and download a print-ready PDF. Everything stays in your browser.</p>
        </div>
        <div className="card space-y-3 p-5">
          <div className="flex gap-2">{(Object.keys(TEMPLATES) as Data["template"][]).map((k) => (
            <button key={k} onClick={() => setD({ ...d, template: k })} aria-pressed={d.template === k} className={`rounded-full border px-4 py-1.5 text-sm ${d.template === k ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300"}`}>{TEMPLATES[k].label}</button>
          ))}</div>
          <label className="block text-sm font-medium">Full name<input value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className={`${inp} mt-1`} /></label>
          <label className="block text-sm font-medium">Top line (optional)<input value={d.heading} onChange={(e) => setD({ ...d, heading: e.target.value })} placeholder="e.g. a blessing or family name" className={`${inp} mt-1`} /></label>
          <div className="flex items-center gap-3 text-sm">
            <label className="btn-ghost cursor-pointer py-1.5">{d.photo ? "Change photo" : "Add photo"}<input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setD({ ...d, photo: await shrink(f) }); }} /></label>
            {d.photo && <button onClick={() => setD({ ...d, photo: "" })} className="text-brand-700">Remove photo</button>}
            <label className="ml-auto flex items-center gap-2"><input type="checkbox" checked={hideEmpty} onChange={(e) => setHideEmpty(e.target.checked)} className="accent-brand-600" />Hide empty fields</label>
          </div>
        </div>
        {d.sections.map((s) => (
          <div key={s.id} className="card space-y-2 p-5">
            <div className="flex items-center gap-2">
              <input value={s.title} onChange={(e) => setSection(s.id, (x) => ({ ...x, title: e.target.value }))} className="flex-1 bg-transparent font-semibold outline-none" aria-label="Section title" />
              <button onClick={() => setD({ ...d, sections: d.sections.filter((x) => x.id !== s.id) })} className="text-xs text-brand-700">Remove section</button>
            </div>
            {s.rows.map((row) => (
              <div key={row.id} className="grid grid-cols-[9rem_1fr_auto] items-center gap-2">
                <input value={row.label} onChange={(e) => setRow(s.id, row.id, { label: e.target.value })} className={`${inp} text-muted`} aria-label="Field name" />
                <input value={row.value} onChange={(e) => setRow(s.id, row.id, { value: e.target.value })} className={inp} aria-label={row.label} />
                <button onClick={() => setSection(s.id, (x) => ({ ...x, rows: x.rows.filter((y) => y.id !== row.id) }))} className="px-1 text-xs text-muted hover:text-brand-700" aria-label="Remove field">✕</button>
              </div>
            ))}
            <button onClick={() => setSection(s.id, (x) => ({ ...x, rows: [...x.rows, r("New field")] }))} className="text-sm font-semibold text-brand-600">+ Add field</button>
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setD({ ...d, sections: [...d.sections, { id: uid(), title: "More details", rows: [r("")] }] })} className="btn-ghost py-2">+ Add section</button>
          <button onClick={() => setD(initial())} className="btn-ghost py-2">Reset sample</button>
        </div>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Preview (A4)</p>
          <button onClick={() => printArea("print-area", { w: 210, h: 297 })} className="btn-primary py-2">Download PDF</button>
        </div>
        <div className="overflow-hidden rounded-lg shadow-lg" style={{ width: 397, height: 561 }}>
          <div style={{ transform: "scale(0.5)", transformOrigin: "top left" }}>
            <div id="print-area" className={`${t.page} ${t.font} text-ink`} style={{ width: "210mm", height: "297mm", padding: "12mm" }}>
              <div className={`h-full ${t.border} p-8`}>
                {d.heading && <p className={`text-center text-sm ${t.heading}`}>{d.heading}</p>}
                <h2 className={`mt-2 text-center text-4xl font-bold ${t.title}`}>{d.name || "Your name"}</h2>
                <p className={`text-center text-xs uppercase tracking-[0.3em] ${t.label_}`}>Biodata</p>
                <div className="mt-6 flex gap-6">
                  <div className="flex-1 space-y-5">
                    {d.sections.map((s) => {
                      const rows = s.rows.filter((x) => !hideEmpty || x.value.trim());
                      if (!rows.length) return null;
                      return (
                        <div key={s.id}>
                          <h3 className={`mb-2 inline-block text-base font-bold ${t.section}`}>{s.title}</h3>
                          <table className="w-full text-[15px] leading-relaxed"><tbody>
                            {rows.map((x) => <tr key={x.id}><td className={`w-48 py-0.5 align-top ${t.label_}`}>{x.label}</td><td className="py-0.5 align-top">: {x.value}</td></tr>)}
                          </tbody></table>
                        </div>
                      );
                    })}
                  </div>
                  {d.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={d.photo} alt="" className={`h-52 w-40 shrink-0 object-cover ${d.template === "traditional" ? "border-4 border-[#b8860b]" : "rounded-lg"}`} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-2 max-w-[397px] text-xs text-muted">Tip: in the print window choose “Save as PDF” as the destination.</p>
      </div>
    </div>
  );
}
