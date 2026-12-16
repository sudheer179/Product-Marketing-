"use client";
import { Analytics } from "@vercel/analytics/next";
import { useConsent } from "./consent";

// Loads Vercel Web Analytics only after the visitor clicks "Allow all".
export default function ConsentAnalytics() {
  return useConsent() === "all" ? <Analytics /> : null;
}
