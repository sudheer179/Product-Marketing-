"use client";
import { useState } from "react";
import { download } from "./ui";

export default function MergePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const move = (i: number, d: number) => setFiles((f) => { const n = [...f]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });

  async function merge() {
    setBusy(true); setError("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const out = await PDFDocument.create();
      for (const f of files) {
        const doc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
        (await out.copyPages(doc, doc.getPageIndices())).forEach((p) => out.addPage(p));
      }
      download(new Blob([new Uint8Array(await out.save())], { type: "application/pdf" }), "merged.pdf");
    } catch {
      setError("One of the files could not be read. Is it a password-protected or damaged PDF?");
    }
    setBusy(false);
  }

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-200 bg-brand-50/40 p-10 text-center hover:border-brand-500">
        <span className="font-semibold">Choose PDF files</span>
        <span className="mt-1 text-sm text-muted">Files are merged on your device and never uploaded.</span>
        <input type="file" accept="application/pdf" multiple className="sr-only" onChange={(e) => setFiles((f) => [...f, ...Array.from(e.target.files ?? [])])} />
      </label>
      {files.length > 0 && (
        <ol className="space-y-2">
          {files.map((f, i) => (
            <li key={i + f.name} className="flex items-center gap-3 rounded-xl bg-soft px-4 py-2 text-sm">
              <span className="w-6 text-muted">{i + 1}.</span><span className="flex-1 truncate font-medium">{f.name}</span>
              <button disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" className="px-2 disabled:opacity-30">↑</button>
              <button disabled={i === files.length - 1} onClick={() => move(i, 1)} aria-label="Move down" className="px-2 disabled:opacity-30">↓</button>
              <button onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label="Remove" className="px-2 text-brand-700">✕</button>
            </li>
          ))}
        </ol>
      )}
      {error && <p className="text-sm text-brand-700">{error}</p>}
      <button disabled={files.length < 2 || busy} onClick={merge} className="btn-primary disabled:opacity-50">{busy ? "Merging…" : `Merge ${files.length || ""} PDFs`}</button>
    </div>
  );
}
