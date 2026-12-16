"use client";
import { useState } from "react";
import { download } from "./ui";

type Result = { name: string; before: number; after: number; blob: Blob; preview: string };
const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(2)} MB` : `${Math.round(n / 1024)} KB`);

async function compress(file: File, quality: number, maxWidth: number, type: string): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / bmp.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  const ctx = canvas.getContext("2d")!;
  if (type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Could not compress"))), type, quality));
}

export default function ImageCompressor() {
  const [quality, setQuality] = useState(0.7);
  const [maxWidth, setMaxWidth] = useState(1920);
  const [type, setType] = useState("image/webp");
  const [results, setResults] = useState<Result[]>([]);
  const [busy, setBusy] = useState(false);
  const ext = type.split("/")[1].replace("jpeg", "jpg");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    const out: Result[] = [];
    for (const f of Array.from(files).filter((f) => f.type.startsWith("image/"))) {
      const blob = await compress(f, quality, maxWidth, type);
      out.push({ name: f.name.replace(/\.[^.]+$/, "") + "-compressed." + ext, before: f.size, after: blob.size, blob, preview: URL.createObjectURL(blob) });
    }
    setResults(out);
    setBusy(false);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium">Quality: {Math.round(quality * 100)}%<input type="range" min={0.3} max={0.95} step={0.05} value={quality} onChange={(e) => setQuality(+e.target.value)} className="mt-2 w-full accent-brand-600" /></label>
        <label className="text-sm font-medium">Max width (px)<input type="number" min={200} value={maxWidth} onChange={(e) => setMaxWidth(+e.target.value || 1920)} className="field mt-1" /></label>
        <label className="text-sm font-medium">Format<select value={type} onChange={(e) => setType(e.target.value)} className="field mt-1"><option value="image/webp">WebP (smallest)</option><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select></label>
      </div>
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-200 bg-brand-50/40 p-10 text-center hover:border-brand-500">
        <span className="font-semibold">{busy ? "Compressing…" : "Choose images or drop them here"}</span>
        <span className="mt-1 text-sm text-muted">JPG, PNG or WebP. Files stay on your device.</span>
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} />
      </label>
      {results.map((r) => (
        <div key={r.preview} className="flex items-center gap-4 rounded-xl bg-soft p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.preview} alt="" className="h-14 w-14 rounded-lg object-cover" />
          <div className="flex-1 text-sm"><p className="font-semibold">{r.name}</p><p className="text-muted">{kb(r.before)} → {kb(r.after)} <b className={r.after < r.before ? "text-emerald-700" : "text-brand-700"}>({Math.round((1 - r.after / r.before) * 100)}% smaller)</b></p></div>
          <button onClick={() => download(r.blob, r.name)} className="btn-primary py-2">Download</button>
        </div>
      ))}
    </div>
  );
}
