import type { Metadata } from "next";
import AppLoader from "@/components/apps/AppLoader";

export const metadata: Metadata = { title: "Biodata Maker: free marriage biodata", description: "Make a clean, printable marriage biodata with photo in minutes. Free, no sign-up, nothing uploaded." };

export default function Page() {
  return <AppLoader app="biodata" />;
}
