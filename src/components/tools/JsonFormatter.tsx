"use client";
import { useState } from "react";
import { CopyButton, textareaCls } from "./ui";

export default function JsonFormatter() {
  const [input, setInput] = useState('{"name":"Brightlane","tools":["json","qr"],"free":true}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const run = (space: number) => {
    try { setOutput(JSON.stringify(JSON.parse(input), null, space)); setError(""); }
    catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Invalid JSON"); }
  };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <label className="text-sm font-medium">Input<textarea value={input} onChange={(e) => setInput(e.target.value)} className={`${textareaCls} mt-1`} spellCheck={false} /></label>
      <label className="text-sm font-medium">Output<textarea readOnly value={output} className={`${textareaCls} mt-1 bg-soft`} /></label>
      <div className="flex flex-wrap items-center gap-2 lg:col-span-2">
        <button onClick={() => run(2)} className="btn-primary py-2">Format</button>
        <button onClick={() => run(0)} className="btn-ghost py-2">Minify</button>
        <CopyButton text={output} />
        {error ? <span className="text-sm text-brand-700">✗ {error}</span> : output && <span className="text-sm text-emerald-700">✓ Valid JSON</span>}
      </div>
    </div>
  );
}
