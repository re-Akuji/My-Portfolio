"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const targets = [
  "h1", "h2", "h3", ".hero-copy p",
  ".slide-copy p", ".project-card > p", ".detail-intro p",
  ".section-content > p", ".section-content > .features", "#contact p", ".email-row",
].join(", ");

export default function EntryMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        // Retire the animation rule so reopening details cannot restart it.
        const finish = () => target.setAttribute("data-entry", "done");
        target.addEventListener("animationend", finish, { once: true });
        target.addEventListener("animationcancel", finish, { once: true });
        target.setAttribute("data-entry", "playing");
      }
    });

    // Cached pages keep their markers when returning from a project.
    document.querySelectorAll(`main :is(${targets}):not([data-entry])`).forEach((element) => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
