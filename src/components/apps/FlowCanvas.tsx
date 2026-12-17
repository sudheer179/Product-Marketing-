"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { uid, useStored } from "./useStored";

/**
 * FlowCanvas embeds the open-source draw.io editor (Apache-2.0) through its
 * embed protocol (https://www.drawio.com/doc/faq/embed-mode). Diagrams are
 * stored only in this browser's localStorage; nothing is sent to our servers.
 */
const ORIGIN = "https://embed.diagrams.net";
const SRC = `${ORIGIN}/?embed=1&proto=json&spin=1&ui=kennedy&libraries=1&noSaveBtn=1&noExitBtn=1&saveAndExit=0&configure=1&lang=en`;

type Diagram = { id: string; name: string; xml: string; updated: number };
type Store = { current: string; diagrams: Diagram[] };

const BLANK = '<mxfile><diagram name="Page-1"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/></root></mxGraphModel></diagram></mxfile>';
const newDiagram = (name = "Untitled diagram"): Diagram => ({ id: uid(), name, xml: "", updated: Date.now() });
const initial = (): Store => { const d = newDiagram(); return { current: d.id, diagrams: [d] }; };

export default function FlowCanvas() {
  const [store, setStore] = useStored<Store>("flowcanvas-v2", initial);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("Loading editor…");
  const [menu, setMenu] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const pendingExport = useRef<{ name: string; format: string } | null>(null);
  const current = store.diagrams.find((d) => d.id === store.current) ?? store.diagrams[0];
  const currentRef = useRef(current);
  useEffect(() => { currentRef.current = current; }, [current]);

  const post = useCallback((msg: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(msg), ORIGIN), []);
  const load = useCallback((d: Diagram) => post({ action: "load", xml: d.xml || BLANK, autosave: 1, title: d.name }), [post]);

  const saveXml = useCallback((xml: string) => {
    const id = currentRef.current.id;
    setStore((s) => ({ ...s, diagrams: s.diagrams.map((d) => (d.id === id ? { ...d, xml, updated: Date.now() } : d)) }));
    setStatus("Saved on this device");
  }, [setStore]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      let m: { event: string; xml?: string; data?: string; format?: string };
      try { m = JSON.parse(e.data); } catch { return; }
      if (m.event === "configure") post({ action: "configure", config: { defaultFonts: ["Inter", "Helvetica", "Arial"], customPresetColors: ["C8102E", "A00C24", "FFF1F2", "1C1B1F", "5F5D66", "FFFFFF"] } });
      else if (m.event === "init") { load(currentRef.current); setReady(true); setStatus("Saved on this device"); }
      else if ((m.event === "autosave" || m.event === "save") && m.xml) {
        saveXml(m.xml);
        post({ action: "status", modified: false }); // already saved locally, so no "leave page?" prompt
      }
      else if (m.event === "template") {
        // A template (or blank page) was picked in the "New diagram" dialog.
        const xml = m.xml || BLANK;
        post({ action: "load", xml, autosave: 1, title: currentRef.current.name });
        saveXml(xml);
      }
      else if (m.event === "export" && m.data && pendingExport.current) {
        const { name, format } = pendingExport.current;
        pendingExport.current = null;
        const a = Object.assign(document.createElement("a"), { href: m.data, download: `${name}.${format === "xmlpng" ? "png" : format}` });
        a.click();
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [post, load, saveXml]);

  const switchTo = (id: string) => {
    const d = store.diagrams.find((x) => x.id === id);
    if (!d) return;
    setStore({ ...store, current: id });
    currentRef.current = d;
    load(d);
    setMenu(false);
  };
  const create = (template = false) => {
    const d = newDiagram();
    setStore((s) => ({ current: d.id, diagrams: [d, ...s.diagrams] }));
    currentRef.current = d;
    load(d);
    if (template) setTimeout(() => post({ action: "template", callback: true }), 300);
    setMenu(false);
  };
  const remove = (id: string) => {
    if (!confirm("Delete this diagram from this device?")) return;
    const rest = store.diagrams.filter((d) => d.id !== id);
    const list = rest.length ? rest : [newDiagram()];
    const next = id === store.current ? list[0] : list.find((d) => d.id === store.current)!;
    setStore({ current: next.id, diagrams: list });
    if (id === store.current) { currentRef.current = next; load(next); }
  };
  const rename = (name: string) => setStore((s) => ({ ...s, diagrams: s.diagrams.map((d) => (d.id === s.current ? { ...d, name } : d)) }));

  const exportAs = (format: "png" | "svg" | "pdf" | "xmlpng") => {
    pendingExport.current = { name: current.name.replace(/[^\w\- ]+/g, "").trim() || "diagram", format };
    post({ action: "export", format, ...(format === "png" || format === "xmlpng" ? { scale: 2, background: "#ffffff" } : {}), spinKey: "export" });
    setMenu(false);
  };
  const downloadDrawio = () => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([current.xml || BLANK], { type: "application/xml" })), download: `${current.name || "diagram"}.drawio` });
    a.click();
    setMenu(false);
  };
  const openFile = async (f?: File) => {
    if (!f) return;
    const xml = await f.text();
    if (!xml.includes("<mxfile") && !xml.includes("<mxGraphModel")) { alert("Please choose a .drawio or .xml diagram file."); return; }
    const d = { ...newDiagram(f.name.replace(/\.(drawio|xml)$/i, "")), xml };
    setStore((s) => ({ current: d.id, diagrams: [d, ...s.diagrams] }));
    currentRef.current = d;
    load(d);
  };

  const btn = "inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm font-semibold hover:border-brand-500 disabled:opacity-40";
  const item = "block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-brand-50";
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-white px-4 py-2">
        <span className="mr-1 font-bold">Flow<span className="text-brand-600">Canvas</span></span>
        <div className="flex flex-col">
          <input value={current.name} onChange={(e) => rename(e.target.value)} aria-label="Diagram name" className="w-48 rounded px-1 text-sm font-semibold outline-none hover:bg-soft focus:bg-soft" />
          <span className="px-1 text-[11px] text-muted">{status}</span>
        </div>
        <div className="relative">
          <button className={btn} onClick={() => setMenu(!menu)} aria-expanded={menu}>My diagrams ({store.diagrams.length}) ▾</button>
          {menu && (
            <div className="absolute left-0 top-full z-20 mt-1 w-80 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl">
              <button className={item} onClick={() => create(false)}>＋ New blank diagram</button>
              <button className={item} onClick={() => create(true)}>＋ New from template…</button>
              <button className={item} onClick={() => { fileRef.current?.click(); setMenu(false); }}>Open .drawio / .xml file…</button>
              <div className="my-2 border-t border-neutral-100" />
              <div className="max-h-64 overflow-auto">
                {store.diagrams.map((d) => (
                  <div key={d.id} className={`flex items-center rounded-lg ${d.id === current.id ? "bg-brand-50" : ""}`}>
                    <button className={`${item} flex-1 truncate`} onClick={() => switchTo(d.id)}>{d.name || "Untitled"}<span className="block text-[11px] text-muted">{new Date(d.updated).toLocaleString()}</span></button>
                    <button onClick={() => remove(d.id)} className="px-3 text-xs text-muted hover:text-brand-700" aria-label={`Delete ${d.name}`}>✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <input ref={fileRef} type="file" accept=".drawio,.xml,application/xml" className="hidden" onChange={(e) => { openFile(e.target.files?.[0]); e.target.value = ""; }} />
        <div className="ml-auto flex flex-wrap gap-2">
          <button className={btn} disabled={!ready} onClick={() => exportAs("png")}>PNG</button>
          <button className={btn} disabled={!ready} onClick={() => exportAs("svg")}>SVG</button>
          <button className={btn} disabled={!ready} onClick={() => exportAs("pdf")}>PDF</button>
          <button className={`${btn} !border-brand-600 !bg-brand-600 !text-white hover:!bg-brand-700`} disabled={!ready} onClick={downloadDrawio} title="Editable file you can open again later">Save file</button>
        </div>
      </div>
      <div className="relative flex-1 bg-soft">
        {!ready && <p className="absolute inset-0 grid place-items-center text-sm text-muted">Opening the diagram editor…</p>}
        <iframe ref={frame} src={SRC} title="FlowCanvas diagram editor" className="h-full w-full border-0" allow="clipboard-read; clipboard-write" />
      </div>
    </div>
  );
}
