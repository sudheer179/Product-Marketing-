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
            <rect width="40" height="40" rx="11" fill="#16070b" />
            <path d="M17.5 11.2C15.8 9.6 9.2 9.4 9.4 14.2c.2 4.4 8.6 4.6 8.6 10.2 0 5-6.6 5.4-9.4 3.4" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M22 32.5L29.6 8.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M33.5 32.5L26.4 8.5" stroke="#e0182d" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 52, fontWeight: 800, color: "#1c1b1f" }}>
            Sudheer&rsquo;s Bright<span style={{ color: "#C8102E" }}>lane</span>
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
