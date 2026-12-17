"use client";
import dynamic from "next/dynamic";

const loading = () => <p className="container-x py-20 text-muted">Loading…</p>;
const apps = {
  flowcanvas: dynamic(() => import("./FlowCanvas"), { ssr: false, loading }),
  searchdesk: dynamic(() => import("./SearchDesk"), { ssr: false, loading }),
  biodata: dynamic(() => import("./Biodata"), { ssr: false, loading }),
  signqr: dynamic(() => import("./SignQR"), { ssr: false, loading }),
};

export default function AppLoader({ app }: { app: keyof typeof apps }) {
  const App = apps[app];
  return <App />;
}
