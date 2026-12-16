"use client";
import QRCode from "qrcode";
import { useEffect, useState } from "react";

export default function QrGenerator() {
  const [text, setText] = useState("https://example.com");
  const [color, setColor] = useState("#C8102E");
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (!text) return;
    QRCode.toDataURL(text, { width: 600, margin: 2, color: { dark: color, light: "#ffffff" } }).then(setUrl).catch(() => setUrl(""));
  }, [text, color]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <label className="block text-sm font-medium">Link or text<textarea value={text} onChange={(e) => setText(e.target.value)} className="field mt-1 min-h-28" /></label>
        <label className="flex items-center gap-3 text-sm font-medium">Colour<input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-10 w-14 rounded" /></label>
        {text && url && <a href={url} download="qr-code.png" className="btn-primary">Download PNG</a>}
      </div>
      <div className="grid place-items-center rounded-xl bg-soft p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {text && url ? <img src={url} alt="QR code preview" className="w-64" /> : <p className="text-sm text-muted">Type something to make a QR code.</p>}
      </div>
    </div>
  );
}
