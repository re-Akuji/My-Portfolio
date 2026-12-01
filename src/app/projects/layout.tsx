import type { ReactNode } from "react";
import Navbar from "@/components/NavBar";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-container">
      <a className="skip-link" href="#project-content">Skip to project content</a>
      <Navbar projectPage />
      <main id="project-content" className="project-detail" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <span>© 2026 Ruj Garcia</span>
        <span>Built with Next.js &amp; TypeScript</span>
      </footer>
    </div>
  );
}
