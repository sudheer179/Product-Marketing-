"use client";
import { useRef, useState } from "react";
import { uid, useStored } from "./useStored";

type Page = { id: string; url: string; title: string; description: string; keyword: string; h1: string };
type Fix = { id: string; text: string; pageId: string; priority: "High" | "Medium" | "Low"; status: "To do" | "Doing" | "Done" };
type Workspace = { site: string; pages: Page[]; fixes: Fix[] };
type Check = { label: string; ok: boolean; tip: string };

const blankPage = (): Page => ({ id: uid(), url: "", title: "", description: "", keyword: "", h1: "" });
const sample = (): Workspace => ({
  site: "example.com",
  pages: [
    { id: "p1", url: "https://example.com/", title: "Home cleaning in Houston | Sparkle Co", description: "Reliable weekly and one-off home cleaning across Houston. Book in 60 seconds on WhatsApp and get a fixed price before we arrive.", keyword: "home cleaning houston", h1: "Home cleaning in Houston" },
    { id: "p2", url: "https://example.com/services/deep-clean", title: "Deep clean", description: "", keyword: "deep cleaning service", h1: "" },
  ],
  fixes: [{ id: "f1", text: "Write a meta description for the deep clean page", pageId: "p2", priority: "High", status: "To do" }],
});

const STOP = new Set(["a", "an", "the", "in", "on", "for", "of", "and", "to", "near", "me", "with", "at", "by"]);
/** True when every meaningful word of the keyword appears in the text (any order). */
const hasKeyword = (text: string, kw: string) => {
  const words = kw.toLowerCase().split(/\s+/).filter((w) => w && !STOP.has(w));
  const t = text.toLowerCase();
  return words.length > 0 && words.every((w) => t.includes(w));
};

export function checks(p: Page): Check[] {
  const kw = p.keyword.trim().toLowerCase();
  const t = p.title.trim(), d = p.description.trim();
  let path = "";
  try { path = new URL(p.url).pathname; } catch {}
  return [
    { label: "Title length 30–60 characters", ok: t.length >= 30 && t.length <= 60, tip: `Title is ${t.length} characters.` },
    { label: "Meta description 70–160 characters", ok: d.length >= 70 && d.length <= 160, tip: `Description is ${d.length} characters.` },
    { label: "Keyword in title", ok: hasKeyword(t, kw), tip: "Use all the words of the keyword in the title, ideally near the start." },
    { label: "Keyword in description", ok: hasKeyword(d, kw), tip: "Use the keyword naturally in the description." },
    { label: "Has an H1 heading", ok: p.h1.trim().length > 0, tip: "Every page needs one clear H1." },
    { label: "Keyword in H1", ok: hasKeyword(p.h1, kw), tip: "The H1 should include the keyword words." },
    { label: "Short, readable URL", ok: !!p.url && path.length <= 75 && !/[A-Z_?=]/.test(path), tip: "Use lowercase words separated by hyphens." },
  ];
}
const score = (p: Page) => { const c = checks(p); return Math.round((c.filter((x) => x.ok).length / c.length) * 100); };
const scoreColor = (s: number) => (s >= 80 ? "bg-emerald-100 text-emerald-800" : s >= 50 ? "bg-amber-100 text-amber-800" : "bg-brand-100 text-brand-700");

function SerpPreview({ p }: { p: Page }) {
  let host = "example.com", path = "";
  try { const u = new URL(p.url); host = u.host; path = u.pathname.split("/").filter(Boolean).join(" › "); } catch {}
  const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4">
      <p className="text-xs text-muted">Google preview</p>
      <p className="mt-2 truncate text-xs text-neutral-600">{host}{path && ` › ${path}`}</p>
      <p className="text-lg leading-snug text-[#1a0dab]">{cut(p.title || "Page title", 60)}</p>
      <p className="text-sm text-neutral-600">{cut(p.description || "Add a meta description to control this text.", 160)}</p>
    </div>
  );
}

export default function SearchDesk() {
  const [ws, setWs] = useStored<Workspace>("searchdesk-v1", sample);
  const [tab, setTab] = useState<"pages" | "fixes" | "report">("pages");
  const [openId, setOpenId] = useState<string | null>(ws.pages[0]?.id ?? null);
  const [newFix, setNewFix] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const updatePage = (id: string, patch: Partial<Page>) => setWs((w) => ({ ...w, pages: w.pages.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));
  const addPage = () => { const p = blankPage(); setWs((w) => ({ ...w, pages: [...w.pages, p] })); setOpenId(p.id); };
  const removePage = (id: string) => setWs((w) => ({ ...w, pages: w.pages.filter((p) => p.id !== id), fixes: w.fixes.filter((f) => f.pageId !== id) }));
  const addFix = (text: string, pageId = "", priority: Fix["priority"] = "Medium") => text.trim() && setWs((w) => ({ ...w, fixes: [...w.fixes, { id: uid(), text: text.trim(), pageId, priority, status: "To do" }] }));
  const updateFix = (id: string, patch: Partial<Fix>) => setWs((w) => ({ ...w, fixes: w.fixes.map((f) => (f.id === id ? { ...f, ...patch } : f)) }));

  const exportJson = () => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([JSON.stringify(ws, null, 2)], { type: "application/json" })), download: `searchdesk-${ws.site || "site"}.json` });
    a.click();
  };
  const importJson = async (f?: File) => {
    if (!f) return;
    try { const data = JSON.parse(await f.text()) as Workspace; if (Array.isArray(data.pages) && Array.isArray(data.fixes)) { setWs(data); setOpenId(data.pages[0]?.id ?? null); } }
    catch { alert("That file isn't a SearchDesk export."); }
  };

  const avg = ws.pages.length ? Math.round(ws.pages.reduce((s, p) => s + score(p), 0) / ws.pages.length) : 0;
  const open = ws.fixes.filter((f) => f.status !== "Done");
  const pageName = (id: string) => { const p = ws.pages.find((x) => x.id === id); return p ? (p.url.replace(/^https?:\/\/[^/]+/, "") || "/") : ""; };
  const tabBtn = (k: typeof tab, label: string) => <button onClick={() => setTab(k)} aria-pressed={tab === k} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === k ? "bg-brand-600 text-white" : "text-muted hover:text-ink"}`}>{label}</button>;
  const field = (label: string, value: string, onChange: (v: string) => void, opts: { area?: boolean; hint?: string; ph?: string } = {}) => (
    <label className="block text-sm font-medium">
      <span className="flex justify-between">{label}{opts.hint && <span className="font-normal text-muted">{opts.hint}</span>}</span>
      {opts.area ? <textarea rows={3} value={value} placeholder={opts.ph} onChange={(e) => onChange(e.target.value)} className="field mt-1" /> : <input value={value} placeholder={opts.ph} onChange={(e) => onChange(e.target.value)} className="field mt-1" />}
    </label>
  );

  return (
    <div className="container-x py-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">Search<span className="text-brand-600">Desk</span></h1>
        <input value={ws.site} onChange={(e) => setWs({ ...ws, site: e.target.value })} aria-label="Website name" placeholder="yourwebsite.com" className="field w-56 py-2" />
        <div className="ml-auto flex gap-2">
          <button onClick={exportJson} className="btn-ghost py-2">Export</button>
          <button onClick={() => fileRef.current?.click()} className="btn-ghost py-2">Import</button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => importJson(e.target.files?.[0])} />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="card p-4"><p className="text-xs text-muted">Pages tracked</p><p className="text-2xl font-bold">{ws.pages.length}</p></div>
        <div className="card p-4"><p className="text-xs text-muted">Average SEO score</p><p className="text-2xl font-bold">{avg}<span className="text-sm text-muted">/100</span></p></div>
        <div className="card p-4"><p className="text-xs text-muted">Open fixes</p><p className="text-2xl font-bold">{open.length}</p></div>
      </div>
      <div className="mt-6 flex gap-1 rounded-full border border-neutral-200 bg-white p-1 w-fit">{tabBtn("pages", "Pages")}{tabBtn("fixes", "Fixes")}{tabBtn("report", "Report")}</div>

      {tab === "pages" && (
        <div className="mt-6 space-y-3">
          {ws.pages.map((p) => {
            const s = score(p), isOpen = openId === p.id;
            return (
              <div key={p.id} className="card p-0">
                <button onClick={() => setOpenId(isOpen ? null : p.id)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${scoreColor(s)}`}>{s}</span>
                  <span className="flex-1 truncate font-medium">{p.url || "New page"}</span>
                  <span className="hidden text-sm text-muted sm:inline">{p.keyword}</span>
                  <span className="text-muted">{isOpen ? "▴" : "▾"}</span>
                </button>
                {isOpen && (
                  <div className="grid gap-6 border-t border-neutral-100 p-5 lg:grid-cols-2">
                    <div className="space-y-3">
                      {field("Page URL", p.url, (v) => updatePage(p.id, { url: v }), { ph: "https://yourwebsite.com/page" })}
                      {field("Target keyword", p.keyword, (v) => updatePage(p.id, { keyword: v }), { ph: "e.g. plumber in houston" })}
                      {field("Title tag", p.title, (v) => updatePage(p.id, { title: v }), { hint: `${p.title.length}/60` })}
                      {field("Meta description", p.description, (v) => updatePage(p.id, { description: v }), { area: true, hint: `${p.description.length}/160` })}
                      {field("H1 heading", p.h1, (v) => updatePage(p.id, { h1: v }))}
                      <button onClick={() => removePage(p.id)} className="text-sm font-semibold text-brand-700">Remove page</button>
                    </div>
                    <div className="space-y-4">
                      <SerpPreview p={p} />
                      <ul className="space-y-2">
                        {checks(p).map((c) => (
                          <li key={c.label} className="flex items-start gap-2 text-sm">
                            <span className={c.ok ? "text-emerald-600" : "text-brand-600"}>{c.ok ? "✓" : "✗"}</span>
                            <span className="flex-1">{c.label}{!c.ok && <span className="block text-xs text-muted">{c.tip}</span>}</span>
                            {!c.ok && <button onClick={() => addFix(`${c.label} (${pageName(p.id) || "page"})`, p.id, "Medium")} className="shrink-0 text-xs font-semibold text-brand-600">+ Fix</button>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <button onClick={addPage} className="btn-primary">+ Add page</button>
        </div>
      )}

      {tab === "fixes" && (
        <div className="mt-6 space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); addFix(newFix); setNewFix(""); }} className="flex gap-2">
            <input value={newFix} onChange={(e) => setNewFix(e.target.value)} placeholder="Add a fix, e.g. compress homepage images" className="field" />
            <button className="btn-primary shrink-0">Add</button>
          </form>
          {ws.fixes.length === 0 && <p className="text-sm text-muted">No fixes yet. Add one here or use “+ Fix” on a failed page check.</p>}
          <div className="space-y-2">
            {[...ws.fixes].sort((a, b) => Number(a.status === "Done") - Number(b.status === "Done") || ["High", "Medium", "Low"].indexOf(a.priority) - ["High", "Medium", "Low"].indexOf(b.priority)).map((f) => (
              <div key={f.id} className={`card flex flex-wrap items-center gap-3 p-4 ${f.status === "Done" ? "opacity-60" : ""}`}>
                <input type="checkbox" checked={f.status === "Done"} onChange={(e) => updateFix(f.id, { status: e.target.checked ? "Done" : "To do" })} className="h-4 w-4 accent-brand-600" aria-label="Done" />
                <span className={`flex-1 text-sm ${f.status === "Done" ? "line-through" : ""}`}>{f.text}{f.pageId && <span className="ml-2 text-xs text-muted">{pageName(f.pageId)}</span>}</span>
                <select value={f.priority} onChange={(e) => updateFix(f.id, { priority: e.target.value as Fix["priority"] })} className="rounded-lg border border-neutral-300 px-2 py-1 text-xs" aria-label="Priority">{["High", "Medium", "Low"].map((x) => <option key={x}>{x}</option>)}</select>
                <select value={f.status} onChange={(e) => updateFix(f.id, { status: e.target.value as Fix["status"] })} className="rounded-lg border border-neutral-300 px-2 py-1 text-xs" aria-label="Status">{["To do", "Doing", "Done"].map((x) => <option key={x}>{x}</option>)}</select>
                <button onClick={() => setWs((w) => ({ ...w, fixes: w.fixes.filter((x) => x.id !== f.id) }))} className="text-xs text-brand-700" aria-label="Delete fix">✕</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "report" && (
        <div className="card mt-6 print:border-0 print:shadow-none">
          <div className="flex items-start justify-between">
            <div><h2 className="text-xl font-bold">SEO report: {ws.site || "your site"}</h2><p className="text-sm text-muted">Average score {avg}/100 · {ws.pages.length} pages · {open.length} open fixes</p></div>
            <button onClick={() => window.print()} className="btn-ghost py-2 print:hidden">Print / PDF</button>
          </div>
          <table className="mt-6 w-full text-left text-sm">
            <thead><tr className="border-b border-neutral-200 text-muted"><th className="py-2">Page</th><th>Keyword</th><th>Score</th><th>Failed checks</th></tr></thead>
            <tbody>
              {ws.pages.map((p) => (
                <tr key={p.id} className="border-b border-neutral-100 align-top">
                  <td className="py-2 pr-3">{pageName(p.id) || "(no URL)"}</td><td className="pr-3">{p.keyword}</td>
                  <td className="pr-3"><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${scoreColor(score(p))}`}>{score(p)}</span></td>
                  <td className="text-muted">{checks(p).filter((c) => !c.ok).map((c) => c.label).join("; ") || "None"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="mt-6 font-semibold">Open fixes</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{open.map((f) => <li key={f.id}>[{f.priority}] {f.text}</li>)}{!open.length && <li>None. Nice work.</li>}</ul>
        </div>
      )}
      <p className="mt-8 text-xs text-muted">Your workspace is saved in this browser only. Use Export to back it up or move it to another device.</p>
    </div>
  );
}
