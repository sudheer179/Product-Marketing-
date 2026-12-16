"use client";
import dynamic from "next/dynamic";

const loading = () => <p className="text-sm text-muted">Loading tool…</p>;
const registry: Record<string, React.ComponentType> = {
  "json-formatter": dynamic(() => import("./JsonFormatter"), { loading }),
  "word-counter": dynamic(() => import("./WordCounter"), { loading }),
  "password-generator": dynamic(() => import("./PasswordGenerator"), { loading }),
  "qr-code-generator": dynamic(() => import("./QrGenerator"), { loading }),
  "image-compressor": dynamic(() => import("./ImageCompressor"), { loading }),
  "merge-pdf": dynamic(() => import("./MergePdf"), { loading }),
  "sql-formatter": dynamic(() => import("./SqlFormatter"), { loading }),
  "csv-to-json": dynamic(() => import("./CsvToJson"), { loading }),
  "emi-calculator": dynamic(() => import("./EmiCalculator"), { loading }),
  "utm-link-builder": dynamic(() => import("./UtmBuilder"), { loading }),
  "pomodoro-timer": dynamic(() => import("./Pomodoro"), { loading }),
  "profit-margin-calculator": dynamic(() => import("./ProfitMargin"), { loading }),
  "age-calculator": dynamic(() => import("./AgeCalculator"), { loading }),
};

export default function ToolRunner({ slug }: { slug: string }) {
  const Tool = registry[slug];
  return Tool ? <Tool /> : <p className="text-muted">This tool is coming soon.</p>;
}
