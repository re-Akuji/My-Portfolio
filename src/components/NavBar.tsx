"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/re-Akuji",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ruj.garcia/",
  },
];

export default function Navbar({ projectPage = false }: { projectPage?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Update active navigation item while scrolling
  useEffect(() => {
    if (projectPage) return;

    function updateActiveSection() {
      const threshold = window.innerHeight * 0.35;
      let current = "hero";

      for (const item of navigation) {
        const section = document.getElementById(item.id);

        if (
          section &&
          section.getBoundingClientRect().top <= threshold
        ) {
          current = item.id;
        }
      }

      // Ensure the last section activates at page bottom
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      ) {
        current = "contact";
      }

      setActiveSection(current);
    }

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [projectPage]);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleNavigation(id: string) {
    setActiveSection(id);
    setIsOpen(false);
  }

  return (
    <>
      {/* Mobile header */}
      <div className="mobile-topbar">
        <Link href={projectPage ? "/#hero" : "#hero"} className="mobile-brand">
          akuji<span>.</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-controls="portfolio-sidebar"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          Menu ☰
        </button>
      </div>

      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        id="portfolio-sidebar"
        className={`portfolio-sidebar ${
          isOpen ? "is-open" : ""
        }`}
      >
        <div className="sidebar-brand">
          <div>
            <Link
              href={projectPage ? "/#hero" : "#hero"}
              className="sidebar-logo"
              onClick={() => handleNavigation("hero")}
            >
              akuji<span>.</span>
            </Link>

            <p>Full-Stack Web Developer</p>
          </div>

          <button
            type="button"
            className="sidebar-close"
            aria-label="Close navigation"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="sidebar-scroll">
          <p className="sidebar-label">MENU</p>

          <nav
            className="sidebar-nav"
            aria-label="Main navigation"
          >
            {navigation.map((item, index) => {
              const isActive = (projectPage ? "projects" : activeSection) === item.id;

              return (
                <Link
                  key={item.id}
                  href={projectPage ? `/${item.href}` : item.href}
                  className={`sidebar-link ${
                    isActive ? "active" : ""
                  }`}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  onClick={() => handleNavigation(item.id)}
                >
                  <span className="sidebar-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{item.label}</span>

                  <span
                    className="sidebar-indicator"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="sidebar-socials">
            <p className="sidebar-label">ELSEWHERE</p>

            <nav aria-label="Social links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-social-link"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="sidebar-footer">
          <p>For work, collaborations & inquiries</p>

          <a href="mailto:garcia.rujmichael@gmail.com">
            Get in touch ↗
          </a>
        </div>
      </aside>
    </>
  );
}
