import { toolCategories } from "./site";

export type Tool = { slug: string; name: string; category: string; description: string; keywords: string[] };

export const tools: Tool[] = [
  { slug: "json-formatter", name: "JSON formatter", category: "Developer", description: "Format, validate and minify JSON with clear error messages.", keywords: ["json", "pretty", "beautify", "validate", "minify"] },
  { slug: "word-counter", name: "Word counter", category: "Text", description: "Count words, characters, sentences and reading time as you type.", keywords: ["words", "characters", "count", "reading time"] },
  { slug: "password-generator", name: "Password generator", category: "Security", description: "Create strong random passwords with the length and characters you choose.", keywords: ["password", "random", "secure", "generate"] },
  { slug: "qr-code-generator", name: "QR code generator", category: "Image", description: "Turn a link or text into a QR code and download it as PNG.", keywords: ["qr", "code", "link", "barcode"] },
  { slug: "image-compressor", name: "Image compressor", category: "Image", description: "Shrink JPG, PNG and WebP images in your browser without uploading them.", keywords: ["image", "compress", "resize", "jpg", "png", "webp"] },
  { slug: "merge-pdf", name: "Merge PDF", category: "PDF", description: "Combine several PDF files into one, in the order you choose.", keywords: ["pdf", "merge", "combine", "join"] },
  { slug: "sql-formatter", name: "SQL formatter", category: "SQL", description: "Make long SQL queries readable with consistent indentation and keywords.", keywords: ["sql", "query", "format", "beautify"] },
  { slug: "csv-to-json", name: "CSV to JSON", category: "Data & CSV", description: "Convert CSV rows into a JSON array, with headers as keys.", keywords: ["csv", "json", "convert", "spreadsheet"] },
  { slug: "emi-calculator", name: "EMI / loan calculator", category: "Calculators", description: "Work out monthly loan payments, total interest and total cost.", keywords: ["emi", "loan", "mortgage", "interest", "payment"] },
];

export const categorySlug = (c: string) => c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const categories = toolCategories.map((name) => ({ name, slug: categorySlug(name), count: tools.filter((t) => t.category === name).length }));
