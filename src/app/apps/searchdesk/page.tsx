import type { Metadata } from "next";
import AppLoader from "@/components/apps/AppLoader";

export const metadata: Metadata = { title: "SearchDesk: free SEO workspace", description: "Track pages, keywords and SEO fixes in one place. Free, runs in your browser." };

export default function Page() {
  return <AppLoader app="searchdesk" />;
}
