"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { email, socials } from "@/data/contact";
import BrandMark from "./BrandMark";
import Icon from "./Icon";

const sections = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export default function NavBar({ projectPage = false }: { projectPage?: boolean }) {
  const [active, setActive] = useState(projectPage ? "projects" : "hero");
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (projectPage) return;
    function updateActive() {
      const headerHeight = header.current?.offsetHeight ?? 0;
      const threshold = Math.max(headerHeight + 1, window.innerHeight * 0.3);
      let current = "hero";
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        // On tall screens the last few anchors can share a scroll position.
        const target = sections.find(({ id }) => window.location.hash === `#${id}`);
        const top = target && document.getElementById(target.id)?.getBoundingClientRect().top;
        current = target && top !== undefined && top >= headerHeight - 1 ? target.id : "contact";
      }
      setActive(current);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, [projectPage]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    function resetMenu() {
      if (desktop.matches) drawer.current?.close();
      else setExpanded(false);
    }
    desktop.addEventListener("change", resetMenu);
    return () => desktop.removeEventListener("change", resetMenu);
  }, []);

  const base = projectPage ? "/" : "";
  const SectionLink = projectPage ? Link : "a";
  function close() {
    setExpanded(false);
    drawer.current?.close();
  }
  const brand = (
    <SectionLink className="brand" href={`${base}#hero`} onClick={close} aria-label="akuji home">
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <BrandMark />
      </svg>
      <span>akuji<span>.</span><small className="sidebar-role">Full-Stack Web Developer</small></span>
    </SectionLink>
  );

  const sidebar = (
    <div className="sidebar">
      <div className="sidebar-heading">
        {brand}
        <button className="icon-button drawer-close" aria-label="Close menu" onClick={close}>
          <Icon name="close" />
        </button>
      </div>
      <div className="sidebar-scroll">
        <p className="sidebar-label">Sections</p>
        <nav aria-label="Main navigation">
          {sections.map(({ id, label }) => (
            <SectionLink key={id} href={`${base}#${id}`} aria-current={active === id ? "location" : undefined}
              className="nav-link" aria-label={label} onClick={close}>
              <Icon name={id} /> <span>{label}</span>
            </SectionLink>
          ))}
        </nav>
        <p className="sidebar-label">Elsewhere</p>
        <nav aria-label="Social links">
          {socials.map(({ name, href, icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="nav-link" aria-label={name}>
              <svg className="mark" aria-hidden="true"><use href={`/marks.svg#${icon}`} /></svg>
              <span>{name}</span> <Icon name="external" />
            </a>
          ))}
        </nav>
      </div>
      <div className="sidebar-footer">
        <p>For work and inquiries</p>
        <a href={`mailto:${email}`} className="text-link" aria-label="Get in touch">
          <Icon name="send" /> <span>Get in touch</span> <Icon name="external" />
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside className="desktop-sidebar" onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}>
        <div className="rail-panel" id={panelId}>{sidebar}</div>
        <button className="rail-toggle" type="button" aria-controls={panelId}
          aria-expanded={expanded} aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          onClick={() => setExpanded((open) => !open)}>
          <Icon name="chevron" />
        </button>
      </aside>
      <header className="mobile-topbar" ref={header}>
        {brand}
        <button className="icon-button" aria-label="Open menu" aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}>
          <Icon name="menu" />
        </button>
      </header>
      <dialog ref={drawer} className="mobile-drawer" aria-label="Site menu"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        {sidebar}
      </dialog>
    </>
  );
}
