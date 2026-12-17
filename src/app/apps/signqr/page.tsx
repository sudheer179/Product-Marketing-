import type { Metadata } from "next";
import AppLoader from "@/components/apps/AppLoader";

export const metadata: Metadata = { title: "SignQR: printable QR code signs", description: "Make print-ready QR signs for menus, reviews, Wi-Fi, payments and WhatsApp. Free, no sign-up." };

export default function Page() {
  return <AppLoader app="signqr" />;
}
