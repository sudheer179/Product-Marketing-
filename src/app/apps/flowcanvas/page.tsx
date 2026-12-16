import type { Metadata } from "next";
import AppLoader from "@/components/apps/AppLoader";

export const metadata: Metadata = { title: "FlowCanvas: free flowchart maker", description: "Draw flowcharts and diagrams in your browser. No login, exports to PNG and SVG." };

export default function Page() {
  return <AppLoader app="flowcanvas" />;
}
