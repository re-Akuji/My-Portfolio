import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SiteLoader from "@/components/SiteLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruj Michael Garcia | Full-Stack Web Developer",
  description: "Web applications by Ruj Michael Garcia (akuji), with project screenshots, source code, and implementation notes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SiteLoader />
        <a className="skip-link" href="#content">Skip to content</a>
        {children}
        <footer className="site-footer">
          <span>© 2026 Ruj Michael Garcia</span>
          <span>Built with Next.js &amp; TypeScript</span>
        </footer>
      </body>
    </html>
  );
}
