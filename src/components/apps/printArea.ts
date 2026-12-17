"use client";

/**
 * Prints one element on its own page by copying it, with the site's styles,
 * into a hidden iframe. Avoids the rest of the page leaking into the PDF.
 */
export function printArea(id: string, page: { w: number; h: number }) {
  const el = document.getElementById(id);
  if (!el) return;
  const styles = [...document.querySelectorAll('link[rel="stylesheet"], style')].map((n) => n.outerHTML).join("");
  const frame = document.createElement("iframe");
  Object.assign(frame.style, { position: "fixed", right: "0", bottom: "0", width: "0", height: "0", border: "0" });
  document.body.appendChild(frame);
  const doc = frame.contentDocument!;
  doc.open();
  doc.write(`<!doctype html><html class="${document.documentElement.className}"><head><base href="${location.origin}/">${styles}
<style>@page{size:${page.w}mm ${page.h}mm;margin:0}html,body{margin:0;padding:0;background:#fff}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head>
<body>${el.outerHTML}</body></html>`);
  doc.close();
  const go = () => {
    frame.contentWindow!.focus();
    frame.contentWindow!.print();
    setTimeout(() => frame.remove(), 1000);
  };
  const links = [...doc.querySelectorAll('link[rel="stylesheet"]')] as HTMLLinkElement[];
  Promise.all(links.map((l) => (l.sheet ? Promise.resolve() : new Promise((r) => { l.onload = l.onerror = r; }))))
    .then(() => doc.fonts?.ready)
    .then(() => setTimeout(go, 150));
}
