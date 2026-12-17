"use client";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { printArea } from "./printArea";
import { useStored } from "./useStored";

type Kind = "menu" | "review" | "wifi" | "pay" | "whatsapp" | "website";
type Size = "a4" | "a5" | "card";
type Data = {
  kind: Kind; business: string; headline: string; sub: string; url: string;
  ssid: string; password: string; security: "WPA" | "WEP" | "nopass"; phone: string; message: string;
  color: string; size: Size; style: "bold" | "minimal" | "frame";
};

const KINDS: Record<Kind, { label: string; headline: string; sub: string; urlLabel?: string; urlPh?: string }> = {
  menu: { label: "Menu", headline: "Scan for our menu", sub: "Order at the counter or ask our team", urlLabel: "Menu link", urlPh: "https://yourwebsite.com/menu" },
  review: { label: "Google review", headline: "Enjoyed your visit?", sub: "Scan to leave us a quick review ★★★★★", urlLabel: "Review link", urlPh: "https://g.page/r/your-business/review" },
  wifi: { label: "Wi-Fi", headline: "Free Wi-Fi", sub: "Scan with your phone camera to connect" },
  pay: { label: "Pay", headline: "Scan to pay", sub: "UPI, PayPal, Venmo or your payment link", urlLabel: "Payment link", urlPh: "https://paypal.me/yourname or upi://pay?pa=..." },
  whatsapp: { label: "WhatsApp", headline: "Chat with us on WhatsApp", sub: "Questions, bookings and orders" },
  website: { label: "Website", headline: "Visit our website", sub: "Offers, booking and more", urlLabel: "Website link", urlPh: "https://yourwebsite.com" },
};
const SIZES: Record<Size, { label: string; w: number; h: number }> = { a4: { label: "A4 poster", w: 210, h: 297 }, a5: { label: "A5 table sign", w: 148, h: 210 }, card: { label: "Card 4×6 in", w: 102, h: 152 } };

const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
function payload(d: Data) {
  if (d.kind === "wifi") return d.ssid ? `WIFI:T:${d.security};S:${esc(d.ssid)};${d.security === "nopass" ? "" : `P:${esc(d.password)};`};` : "";
  if (d.kind === "whatsapp") { const n = d.phone.replace(/\D/g, ""); return n ? `https://wa.me/${n}${d.message ? `?text=${encodeURIComponent(d.message)}` : ""}` : ""; }
  return d.url.trim();
}

const initial = (): Data => ({ kind: "menu", business: "Your Business", headline: KINDS.menu.headline, sub: KINDS.menu.sub, url: "", ssid: "", password: "", security: "WPA", phone: "", message: "Hi! I have a question.", color: "#C8102E", size: "a5", style: "bold" });

export default function SignQR() {
  const [d, setD] = useStored<Data>("signqr-v1", initial);
  const [svg, setSvg] = useState("");
  const text = payload(d);
  useEffect(() => {
    let alive = true;
    QRCode.toString(text || " ", { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: d.style === "bold" ? "#1c1b1f" : d.color, light: "#ffffff00" } })
      .then((s) => alive && setSvg(s)).catch(() => alive && setSvg(""));
    return () => { alive = false; };
  }, [text, d.color, d.style]);

  const setKind = (k: Kind) => setD({ ...d, kind: k, headline: KINDS[k].headline, sub: KINDS[k].sub });
  const downloadPng = async () => {
    const url = await QRCode.toDataURL(text, { width: 1200, margin: 2, color: { dark: "#1c1b1f", light: "#ffffff" } });
    Object.assign(document.createElement("a"), { href: url, download: "qr-code.png" }).click();
  };

  const sz = SIZES[d.size];
  const scale = 420 / (sz.h * 3.78); // preview fits 420px tall
  const inp = "field mt-1 py-2";
  const k = KINDS[d.kind];
  const extra = d.kind === "wifi" ? (
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="text-sm font-medium sm:col-span-1">Network name<input value={d.ssid} onChange={(e) => setD({ ...d, ssid: e.target.value })} className={inp} /></label>
      <label className="text-sm font-medium">Password<input value={d.password} onChange={(e) => setD({ ...d, password: e.target.value })} className={inp} disabled={d.security === "nopass"} /></label>
      <label className="text-sm font-medium">Security<select value={d.security} onChange={(e) => setD({ ...d, security: e.target.value as Data["security"] })} className={inp}><option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">None</option></select></label>
    </div>
  ) : d.kind === "whatsapp" ? (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium">WhatsApp number (with country code)<input value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} placeholder="+1 832 555 0100" className={inp} /></label>
      <label className="text-sm font-medium">Pre-filled message<input value={d.message} onChange={(e) => setD({ ...d, message: e.target.value })} className={inp} /></label>
    </div>
  ) : (
    <label className="block text-sm font-medium">{k.urlLabel}<input value={d.url} onChange={(e) => setD({ ...d, url: e.target.value })} placeholder={k.urlPh} className={inp} /></label>
  );

  const frame = d.style === "frame";
  return (
    <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_auto]">
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold">Sign<span className="text-brand-600">QR</span></h1>
          <p className="text-sm text-muted">Make a print-ready QR sign for your counter, table or window in a minute.</p>
        </div>
        <div className="card space-y-4 p-5">
          <p className="text-sm font-semibold">1. What should the QR code do?</p>
          <div className="flex flex-wrap gap-2">{(Object.keys(KINDS) as Kind[]).map((x) => (
            <button key={x} onClick={() => setKind(x)} aria-pressed={d.kind === x} className={`rounded-full border px-4 py-1.5 text-sm ${d.kind === x ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300"}`}>{KINDS[x].label}</button>
          ))}</div>
          {extra}
          {!text && <p className="text-xs text-brand-700">Fill this in to generate your QR code.</p>}
        </div>
        <div className="card space-y-3 p-5">
          <p className="text-sm font-semibold">2. Words on the sign</p>
          <label className="block text-sm font-medium">Business name<input value={d.business} onChange={(e) => setD({ ...d, business: e.target.value })} className={inp} /></label>
          <label className="block text-sm font-medium">Headline<input value={d.headline} onChange={(e) => setD({ ...d, headline: e.target.value })} className={inp} /></label>
          <label className="block text-sm font-medium">Small text<input value={d.sub} onChange={(e) => setD({ ...d, sub: e.target.value })} className={inp} /></label>
        </div>
        <div className="card space-y-3 p-5">
          <p className="text-sm font-semibold">3. Design</p>
          <div className="flex flex-wrap items-center gap-2">
            {(["bold", "minimal", "frame"] as const).map((s) => <button key={s} onClick={() => setD({ ...d, style: s })} aria-pressed={d.style === s} className={`rounded-full border px-4 py-1.5 text-sm capitalize ${d.style === s ? "border-brand-600 bg-brand-600 text-white" : "border-neutral-300"}`}>{s}</button>)}
            <label className="ml-2 flex items-center gap-2 text-sm">Colour<input type="color" value={d.color} onChange={(e) => setD({ ...d, color: e.target.value })} className="h-9 w-12 rounded" /></label>
          </div>
          <div className="flex flex-wrap gap-2">{(Object.keys(SIZES) as Size[]).map((s) => <button key={s} onClick={() => setD({ ...d, size: s })} aria-pressed={d.size === s} className={`rounded-full border px-4 py-1.5 text-sm ${d.size === s ? "border-ink bg-ink text-white" : "border-neutral-300"}`}>{SIZES[s].label}</button>)}</div>
        </div>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button disabled={!text} onClick={() => printArea("print-area", { w: sz.w, h: sz.h })} className="btn-primary py-2 disabled:opacity-50">Print / save PDF</button>
          <button disabled={!text} onClick={downloadPng} className="btn-ghost py-2 disabled:opacity-50">QR as PNG</button>
        </div>
        <div className="overflow-hidden rounded-lg shadow-lg" style={{ width: sz.w * 3.78 * scale, height: 420 }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
            <div id="print-area" className="flex flex-col items-center text-center" style={{ width: `${sz.w}mm`, height: `${sz.h}mm`, padding: `${sz.w * 0.07}mm`, background: d.style === "bold" ? d.color : "#fff", color: d.style === "bold" ? "#fff" : "#1c1b1f", fontFamily: "Inter, Arial, sans-serif" }}>
              <div className="flex h-full w-full flex-col items-center justify-between" style={frame ? { border: `${sz.w * 0.02}mm solid ${d.color}`, borderRadius: `${sz.w * 0.05}mm`, padding: `${sz.w * 0.05}mm` } : undefined}>
                <p style={{ fontSize: `${sz.w * 0.06}mm`, fontWeight: 700, letterSpacing: "0.04em", color: d.style === "bold" ? "#fff" : d.color }}>{d.business}</p>
                <p style={{ fontSize: `${sz.w * 0.1}mm`, fontWeight: 800, lineHeight: 1.1 }}>{d.headline}</p>
                <div style={{ background: "#fff", padding: `${sz.w * 0.04}mm`, borderRadius: `${sz.w * 0.04}mm`, width: `${sz.w * 0.62}mm` }}>
                  {text && svg ? <div className="[&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} /> : <div style={{ aspectRatio: "1", background: "#f3f3f3" }} />}
                </div>
                <p style={{ fontSize: `${sz.w * 0.045}mm`, opacity: 0.9 }}>{d.kind === "wifi" && d.ssid ? `${d.sub} · Network: ${d.ssid}` : d.sub}</p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-2 max-w-[300px] text-xs text-muted">Test the code with your phone before printing. Choose “Save as PDF” in the print window to get a file for a print shop.</p>
      </div>
    </div>
  );
}
