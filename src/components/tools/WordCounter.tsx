"use client";
import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const stats = [
    ["Words", words],
    ["Characters", text.length],
    ["Without spaces", text.replace(/\s/g, "").length],
    ["Sentences", (text.match(/[^.!?]+[.!?]+/g) || []).length],
    ["Paragraphs", text.split(/\n\s*\n/).filter((p) => p.trim()).length],
    ["Reading time", `${Math.max(words ? 1 : 0, Math.round(words / 230))} min`],
  ];
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map(([k, v]) => <div key={k} className="rounded-xl bg-soft p-3"><p className="text-xs text-muted">{k}</p><p className="text-xl font-bold">{v}</p></div>)}
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here…" className="field mt-4 min-h-64" aria-label="Text" />
    </div>
  );
}
