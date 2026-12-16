"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { uid, useStored } from "./useStored";

type Shape = "process" | "decision" | "terminal" | "note";
type Node = { id: string; shape: Shape; x: number; y: number; w: number; h: number; text: string };
type Edge = { id: string; from: string; to: string; label: string };
type Doc = { nodes: Node[]; edges: Edge[] };
type Sel = { kind: "node" | "edge"; id: string } | null;

const W = 1800, H = 1100, GRID = 10;
const RED = "#C8102E";
const snap = (n: number) => Math.round(n / GRID) * GRID;

const SHAPES: Record<Shape, { label: string; w: number; h: number; fill: string; text: string }> = {
  terminal: { label: "Start / End", w: 160, h: 60, fill: "#fff1f2", text: "Start" },
  process: { label: "Step", w: 180, h: 70, fill: "#ffffff", text: "Step" },
  decision: { label: "Decision", w: 180, h: 110, fill: "#fffbeb", text: "Yes or no?" },
  note: { label: "Note", w: 170, h: 80, fill: "#fef9c3", text: "Note" },
};

function template(): Doc {
  const n = (id: string, shape: Shape, x: number, y: number, text: string): Node => ({ id, shape, x, y, w: SHAPES[shape].w, h: SHAPES[shape].h, text });
  return {
    nodes: [
      n("a", "terminal", 420, 60, "Visitor lands on site"),
      n("b", "process", 410, 180, "Reads services page"),
      n("c", "decision", 410, 310, "Ready to talk?"),
      n("d", "process", 410, 490, "Sends WhatsApp\nor form enquiry"),
      n("e", "process", 700, 330, "Reads a guide\nor uses a free tool"),
      n("f", "terminal", 420, 620, "New customer"),
    ],
    edges: [
      { id: "1", from: "a", to: "b", label: "" },
      { id: "2", from: "b", to: "c", label: "" },
      { id: "3", from: "c", to: "d", label: "Yes" },
      { id: "4", from: "c", to: "e", label: "Not yet" },
      { id: "5", from: "e", to: "b", label: "" },
      { id: "6", from: "d", to: "f", label: "" },
    ],
  };
}

/** Point where the line from the node centre towards (tx,ty) leaves the shape outline. */
function anchor(n: Node, tx: number, ty: number) {
  const cx = n.x + n.w / 2, cy = n.y + n.h / 2, dx = tx - cx, dy = ty - cy, hw = n.w / 2, hh = n.h / 2;
  if (!dx && !dy) return { x: cx, y: cy };
  let t: number;
  if (n.shape === "decision") t = 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh);
  else if (n.shape === "terminal") t = Math.min(1 / Math.sqrt((dx / hw) ** 2 + (dy / hh) ** 2), Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9)));
  else t = Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9));
  return { x: cx + dx * t, y: cy + dy * t };
}

function ShapeOutline({ n, selected, pending }: { n: Node; selected: boolean; pending: boolean }) {
  const stroke = selected || pending ? RED : "#3f3d45";
  const sw = selected || pending ? 2.5 : 1.5;
  const fill = SHAPES[n.shape].fill;
  if (n.shape === "decision") return <polygon points={`${n.x + n.w / 2},${n.y} ${n.x + n.w},${n.y + n.h / 2} ${n.x + n.w / 2},${n.y + n.h} ${n.x},${n.y + n.h / 2}`} fill={fill} stroke={stroke} strokeWidth={sw} />;
  const rx = n.shape === "terminal" ? n.h / 2 : n.shape === "note" ? 2 : 10;
  return <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={n.shape === "note" ? "5 4" : undefined} />;
}

function Label({ n }: { n: Node }) {
  const lines = n.text.split("\n");
  const cy = n.y + n.h / 2 - ((lines.length - 1) * 18) / 2;
  return (
    <text x={n.x + n.w / 2} textAnchor="middle" fontSize="14" fontFamily="Inter, Arial, sans-serif" fill="#1c1b1f" style={{ pointerEvents: "none", userSelect: "none" }}>
      {lines.map((l, i) => <tspan key={i} x={n.x + n.w / 2} y={cy + i * 18} dominantBaseline="middle">{l}</tspan>)}
    </text>
  );
}

export default function FlowCanvas() {
  const [doc, setDoc] = useStored<Doc>("flowcanvas-v1", template);
  const [sel, setSel] = useState<Sel>(null);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [connectMode, setConnectMode] = useState(false);
  const [editing, setEditing] = useState<{ kind: "node" | "edge"; id: string } | null>(null);
  const history = useRef<Doc[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: string; ox: number; oy: number; moved: boolean; before: Doc } | null>(null);

  const commit = useCallback((next: Doc | ((d: Doc) => Doc), before?: Doc) => {
    setDoc((d) => {
      history.current = [...history.current.slice(-49), before ?? d];
      return typeof next === "function" ? next(d) : next;
    });
  }, [setDoc]);

  const undo = useCallback(() => {
    const prev = history.current.pop();
    if (prev) { setDoc(prev); setSel(null); }
  }, [setDoc]);

  const removeSelected = useCallback(() => {
    if (!sel) return;
    commit((d) => sel.kind === "node"
      ? { nodes: d.nodes.filter((n) => n.id !== sel.id), edges: d.edges.filter((e) => e.from !== sel.id && e.to !== sel.id) }
      : { ...d, edges: d.edges.filter((e) => e.id !== sel.id) });
    setSel(null);
  }, [sel, commit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (editing || (e.target as HTMLElement).closest("input,textarea")) return;
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); removeSelected(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); undo(); }
      else if (e.key === "Escape") { setConnectFrom(null); setConnectMode(false); setSel(null); }
      else if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey) setConnectMode((m) => !m);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, removeSelected, undo]);

  const pt = (e: React.PointerEvent | React.MouseEvent) => {
    const svg = svgRef.current!;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };

  const addNode = (shape: Shape) => {
    const s = SHAPES[shape];
    const wrap = svgRef.current?.parentElement;
    // Find the first free spot in the visible area so new shapes never land on top of others.
    const left = wrap?.scrollLeft ?? 0, top = wrap?.scrollTop ?? 0;
    const viewW = Math.min(wrap?.clientWidth ?? 1000, W), viewH = Math.min(wrap?.clientHeight ?? 700, H);
    const free = (x: number, y: number) => doc.nodes.every((n) => x + s.w + 20 < n.x || x > n.x + n.w + 20 || y + s.h + 20 < n.y || y > n.y + n.h + 20);
    let x = snap(left + 40), y = snap(top + 40);
    search: for (let yy = top + 40; yy + s.h < top + viewH; yy += 40)
      for (let xx = left + 40; xx + s.w < left + viewW; xx += 40)
        if (free(xx, yy)) { x = snap(xx); y = snap(yy); break search; }
    const node: Node = { id: uid(), shape, x, y, w: s.w, h: s.h, text: s.text };
    commit((d) => ({ ...d, nodes: [...d.nodes, node] }));
    setSel({ kind: "node", id: node.id });
  };

  const onNodeDown = (e: React.PointerEvent, n: Node) => {
    e.stopPropagation();
    if (connectMode || connectFrom) {
      if (!connectFrom) { setConnectFrom(n.id); return; }
      if (connectFrom !== n.id && !doc.edges.some((x) => x.from === connectFrom && x.to === n.id)) {
        commit((d) => ({ ...d, edges: [...d.edges, { id: uid(), from: connectFrom, to: n.id, label: "" }] }));
      }
      setConnectFrom(null);
      return;
    }
    setSel({ kind: "node", id: n.id });
    const p = pt(e);
    drag.current = { id: n.id, ox: p.x - n.x, oy: p.y - n.y, moved: false, before: doc };
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const dr = drag.current;
    if (!dr) return;
    const p = pt(e);
    const x = Math.max(0, Math.min(W - 40, snap(p.x - dr.ox))), y = Math.max(0, Math.min(H - 40, snap(p.y - dr.oy)));
    dr.moved = true;
    setDoc((d) => ({ ...d, nodes: d.nodes.map((n) => (n.id === dr.id ? { ...n, x, y } : n)) }));
  };

  const onUp = () => {
    const dr = drag.current;
    if (dr?.moved) history.current = [...history.current.slice(-49), dr.before];
    drag.current = null;
  };

  const exportSvg = (): string => {
    const svg = svgRef.current!.cloneNode(true) as SVGSVGElement;
    svg.querySelectorAll("[data-ui]").forEach((el) => el.remove());
    const xs = doc.nodes.flatMap((n) => [n.x, n.x + n.w]), ys = doc.nodes.flatMap((n) => [n.y, n.y + n.h]);
    const minX = Math.min(...xs, 0) - 30, minY = Math.min(...ys, 0) - 30, maxX = Math.max(...xs, 200) + 30, maxY = Math.max(...ys, 200) + 30;
    svg.setAttribute("viewBox", `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);
    svg.setAttribute("width", String(maxX - minX));
    svg.setAttribute("height", String(maxY - minY));
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    Object.entries({ x: minX, y: minY, width: maxX - minX, height: maxY - minY, fill: "#fff" }).forEach(([k, v]) => bg.setAttribute(k, String(v)));
    svg.insertBefore(bg, svg.querySelector("g"));
    return new XMLSerializer().serializeToString(svg);
  };
  const save = (blob: Blob, name: string) => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const downloadSvg = () => save(new Blob([exportSvg()], { type: "image/svg+xml" }), "flowcanvas.svg");
  const downloadPng = () => {
    const src = exportSvg();
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.width * 2; c.height = img.height * 2;
      const ctx = c.getContext("2d")!;
      ctx.scale(2, 2); ctx.drawImage(img, 0, 0);
      c.toBlob((b) => b && save(b, "flowcanvas.png"), "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
  };

  const byId = (id: string) => doc.nodes.find((n) => n.id === id);
  const editingNode = editing?.kind === "node" ? byId(editing.id) : null;
  const editingEdge = editing?.kind === "edge" ? doc.edges.find((e) => e.id === editing.id) : null;
  const edgeMid = (e: Edge) => {
    const a = byId(e.from), b = byId(e.to);
    return a && b ? { x: (a.x + a.w / 2 + b.x + b.w / 2) / 2, y: (a.y + a.h / 2 + b.y + b.h / 2) / 2 } : { x: 0, y: 0 };
  };

  const btn = "rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium hover:border-brand-500 disabled:opacity-40";
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-white px-4 py-2">
        <span className="mr-2 font-bold">Flow<span className="text-brand-600">Canvas</span></span>
        {(Object.keys(SHAPES) as Shape[]).map((s) => <button key={s} className={btn} onClick={() => addNode(s)}>+ {SHAPES[s].label}</button>)}
        <span className="mx-1 h-6 w-px bg-neutral-200" />
        <button className={`${btn} ${connectMode ? "!border-brand-600 bg-brand-600 text-white" : ""}`} onClick={() => { setConnectMode(!connectMode); setConnectFrom(null); }} title="Shortcut: C">↗ Connect</button>
        <button className={btn} disabled={!sel} onClick={removeSelected}>Delete</button>
        <button className={btn} onClick={undo}>Undo</button>
        <span className="mx-1 h-6 w-px bg-neutral-200" />
        <button className={btn} onClick={downloadPng}>Export PNG</button>
        <button className={btn} onClick={downloadSvg}>Export SVG</button>
        <button className={btn} onClick={() => { commit({ nodes: [], edges: [] }); setSel(null); }}>Clear</button>
        <button className={btn} onClick={() => { commit(template()); setSel(null); }}>Template</button>
        <span className="ml-auto text-xs text-muted">
          {connectMode || connectFrom ? (connectFrom ? "Now click the shape to connect to" : "Click the first shape") : "Drag to move · double-click to edit text · saved in your browser"}
        </span>
      </div>
      <div className="relative flex-1 overflow-auto bg-soft">
        <svg ref={svgRef} width={W} height={H} viewBox={`0 0 ${W} ${H}`} onPointerMove={onMove} onPointerUp={onUp} onPointerDown={() => { setSel(null); setConnectFrom(null); }} className={connectMode ? "cursor-crosshair" : ""}>
          <defs>
            <pattern id="fc-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e2dede" /></pattern>
            <marker id="fc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3f3d45" /></marker>
            <marker id="fc-arrow-sel" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={RED} /></marker>
          </defs>
          <rect data-ui width={W} height={H} fill="url(#fc-grid)" />
          <g>
            {doc.edges.map((e) => {
              const a = byId(e.from), b = byId(e.to);
              if (!a || !b) return null;
              const p1 = anchor(a, b.x + b.w / 2, b.y + b.h / 2), p2 = anchor(b, a.x + a.w / 2, a.y + a.h / 2);
              const on = sel?.kind === "edge" && sel.id === e.id;
              const m = edgeMid(e);
              return (
                <g key={e.id}>
                  <line data-ui x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="transparent" strokeWidth={14} style={{ cursor: "pointer" }}
                    onPointerDown={(ev) => { ev.stopPropagation(); setSel({ kind: "edge", id: e.id }); }}
                    onDoubleClick={() => setEditing({ kind: "edge", id: e.id })} />
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={on ? RED : "#3f3d45"} strokeWidth={on ? 2.5 : 1.6} markerEnd={`url(#${on ? "fc-arrow-sel" : "fc-arrow"})`} style={{ pointerEvents: "none" }} />
                  {e.label && (
                    <g style={{ pointerEvents: "none" }}>
                      <rect x={m.x - e.label.length * 4 - 8} y={m.y - 11} width={e.label.length * 8 + 16} height={22} rx={11} fill="#fff" stroke="#e5e5e5" />
                      <text x={m.x} y={m.y} textAnchor="middle" dominantBaseline="middle" fontSize="12" fontFamily="Inter, Arial, sans-serif" fill="#5f5d66">{e.label}</text>
                    </g>
                  )}
                </g>
              );
            })}
            {doc.nodes.map((n) => (
              <g key={n.id} onPointerDown={(e) => onNodeDown(e, n)} onDoubleClick={() => setEditing({ kind: "node", id: n.id })} style={{ cursor: connectMode ? "crosshair" : "move" }}>
                <ShapeOutline n={n} selected={sel?.kind === "node" && sel.id === n.id} pending={connectFrom === n.id} />
                <Label n={n} />
              </g>
            ))}
          </g>
        </svg>
        {editingNode && (
          <textarea autoFocus defaultValue={editingNode.text} aria-label="Shape text"
            className="absolute rounded-md border-2 border-brand-600 bg-white p-2 text-center text-sm outline-none"
            style={{ left: editingNode.x, top: editingNode.y, width: Math.max(editingNode.w, 160), height: Math.max(editingNode.h, 60) }}
            onBlur={(e) => { const text = e.target.value; commit((d) => ({ ...d, nodes: d.nodes.map((n) => (n.id === editingNode.id ? { ...n, text } : n)) })); setEditing(null); }}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); (e.target as HTMLTextAreaElement).blur(); } if (e.key === "Escape") setEditing(null); }} />
        )}
        {editingEdge && (() => { const m = edgeMid(editingEdge); return (
          <input autoFocus defaultValue={editingEdge.label} placeholder="Arrow label" aria-label="Arrow label"
            className="absolute w-36 rounded-full border-2 border-brand-600 bg-white px-3 py-1 text-center text-sm outline-none"
            style={{ left: m.x - 72, top: m.y - 16 }}
            onBlur={(e) => { const label = e.target.value; commit((d) => ({ ...d, edges: d.edges.map((x) => (x.id === editingEdge.id ? { ...x, label } : x)) })); setEditing(null); }}
            onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); if (e.key === "Escape") setEditing(null); }} />
        ); })()}
      </div>
    </div>
  );
}
