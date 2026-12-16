"use client";
import { format } from "sql-formatter";
import { useState } from "react";
import { CopyButton, textareaCls } from "./ui";

const dialects = { sql: "Standard SQL", mysql: "MySQL", postgresql: "PostgreSQL", tsql: "SQL Server", sqlite: "SQLite", bigquery: "BigQuery" } as const;

export default function SqlFormatter() {
  const [input, setInput] = useState("select id, name, email from customers c join orders o on o.customer_id = c.id where o.total > 100 order by o.created_at desc limit 10;");
  const [dialect, setDialect] = useState<keyof typeof dialects>("sql");
  const [upper, setUpper] = useState(true);
  let output = "", error = "";
  try { output = input.trim() ? format(input, { language: dialect, keywordCase: upper ? "upper" : "preserve" }) : ""; }
  catch (e) { error = e instanceof Error ? e.message.split("\n")[0] : "Could not parse"; }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <select value={dialect} onChange={(e) => setDialect(e.target.value as keyof typeof dialects)} className="field w-auto" aria-label="SQL dialect">
          {Object.entries(dialects).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <label className="flex items-center gap-2"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} className="accent-brand-600" />Uppercase keywords</label>
        <CopyButton text={output} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} aria-label="SQL input" spellCheck={false} />
        <textarea readOnly value={error ? `Error: ${error}` : output} className={`${textareaCls} bg-soft`} aria-label="Formatted SQL" />
      </div>
    </div>
  );
}
