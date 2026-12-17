import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import ConsentAnalytics from "@/components/ConsentAnalytics";
import Reveal from "@/components/Reveal";
import ChatLauncher from "@/components/ChatLauncher";

const body = DM_Sans({ variable: "--nf-body", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--nf-display", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--nf-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: websites, automation and free tools`, template: `%s | ${site.name}` },
  description: site.tagline,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
  };
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${serif.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-clip font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatLauncher />
        <CookieBanner />
        <Reveal />
        <ConsentAnalytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
