import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: websites, automation and free tools`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 72, borderTop: "18px solid #C8102E" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 40 40">
            <rect width="40" height="40" rx="11" fill="#C8102E" />
            <path d="M10.5 32C13 24.5 16.5 19.5 19 15.5M29.5 32C27 24.5 23.5 19.5 21 15.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M20 4.5l1.7 4.1 4.1 1.7-4.1 1.7L20 16.1l-1.7-4.1-4.1-1.7 4.1-1.7z" fill="#fff" />
          </svg>
          <div style={{ display: "flex", fontSize: 52, fontWeight: 800, color: "#1c1b1f" }}>
            Bright<span style={{ color: "#C8102E" }}>lane</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, color: "#1c1b1f", lineHeight: 1.1 }}>Websites and tools that</div>
          <div style={{ fontSize: 72, fontWeight: 800, color: "#C8102E", lineHeight: 1.1 }}>bring in real enquiries.</div>
        </div>
        <div style={{ fontSize: 28, color: "#5f5d66" }}>Websites · WhatsApp automation · SEO · Free tools</div>
      </div>
    ),
    size,
  );
}
