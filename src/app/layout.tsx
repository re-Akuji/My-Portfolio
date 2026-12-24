import type { Metadata } from "next";
import { Suspense } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SiteLoader from "@/components/SiteLoader";
import EntryMotion from "@/components/EntryMotion";
import "./globals.css";
import "@/styles/navigation.css";
import "@/styles/hero.css";
import "@/styles/sections.css";
import "@/styles/projects.css";
import "@/styles/motion.css";

export const metadata: Metadata = {
  title: "Ruj Michael Garcia | Full-Stack Web Developer",
  description: "Web applications by Ruj Michael Garcia (akuji), with project screenshots, source code, and implementation notes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SiteLoader />
        <Suspense fallback={null}><EntryMotion /></Suspense>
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
