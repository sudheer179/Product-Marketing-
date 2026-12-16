"use client";
import { useState } from "react";
import { CopyButton, download, textareaCls } from "./ui";

export function parseCsv(text: string, delim: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === delim) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v !== ""));
}

export default function CsvToJson() {
  const [input, setInput] = useState("name,city,orders\nAsha,\"Houston, TX\",3\nBen,Austin,5");
  const [delim, setDelim] = useState(",");
  const [numbers, setNumbers] = useState(true);
  const rows = parseCsv(input, delim === "tab" ? "\t" : delim);
  const [head, ...body] = rows;
  const data = head ? body.map((r) => Object.fromEntries(head.map((h, i) => { const v = r[i] ?? ""; return [h.trim(), numbers && v.trim() !== "" && !isNaN(+v) ? +v : v]; }))) : [];
  const output = JSON.stringify(data, null, 2);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">Delimiter<select value={delim} onChange={(e) => setDelim(e.target.value)} className="field w-auto py-2"><option value=",">Comma</option><option value=";">Semicolon</option><option value="tab">Tab</option><option value="|">Pipe</option></select></label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} className="accent-brand-600" />Detect numbers</label>
        <span className="text-muted">{data.length} rows</span>
        <CopyButton text={output} />
        <button onClick={() => download(new Blob([output], { type: "application/json" }), "data.json")} className="btn-ghost py-2">Download</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} aria-label="CSV input" spellCheck={false} />
        <textarea readOnly value={output} className={`${textareaCls} bg-soft`} aria-label="JSON output" />
      </div>
    </div>
  );
}
