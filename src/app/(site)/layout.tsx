import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Sprite } from "@/components/Sprite";
import "../site.css";

const outfit = localFont({ src: "../../fonts/outfit.woff2", weight: "100 900", variable: "--font-outfit" });

export const metadata: Metadata = {
  title: { default: "Africa Consumer Health Network", template: "%s | Africa Consumer Health Network" },
  description: "The business association and growth network for consumer health, starting in Nigeria. We connect businesses to funding, partners and one another.",
};
export const viewport: Viewport = { themeColor: "#FFF8E7" };

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Sprite />
        <Header />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
