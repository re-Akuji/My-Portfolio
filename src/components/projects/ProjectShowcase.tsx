"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/components/Icon";

function formatSlideNumber(value: number) {
  return String(value).padStart(2, "0");
}

function slideWidth(el: HTMLElement, last: number) {
  return (el.scrollWidth - el.clientWidth) / last;
}

export default function ProjectShowcase({ children, titles }: { children: ReactNode; titles: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const last = titles.length - 1;

  function goTo(index: number) {
    const el = track.current;
    if (!el || !last || index < 0 || index > last) return;
    el.scrollTo({ left: index * slideWidth(el, last) });
  }

  useEffect(() => {
    const el = track.current;
    if (!el || last < 1) return;

    // Only translate vertical wheel gestures over the screenshot. Leave horizontal
    // trackpad motion, touch, zoom and scrolling past either end to the browser.
    let lastWheel = -Infinity;
    let lastDirection = 0;
    function wheel(event: WheelEvent) {
      if (!el || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (!(event.target instanceof Element) || !event.target.closest(".project-window")) return;
      const now = performance.now();
      const step = Math.sign(event.deltaY);
      const continuing = now - lastWheel < 160 && lastDirection === step;
      lastWheel = now;
      lastDirection = step;
      const limit = el.scrollWidth - el.clientWidth;
      if (step < 0 ? el.scrollLeft <= 1 : el.scrollLeft >= limit - 1) return;
      event.preventDefault();
      if (!continuing) {
        const width = slideWidth(el, last);
        const index = Math.round(el.scrollLeft / width);
        el.scrollTo({ left: (index + step) * width });
      }
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [last]);

  return (
    <div className="showcase" role="group" aria-roledescription="carousel" aria-label="Projects"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          goTo(current + (event.key === "ArrowRight" ? 1 : -1));
          track.current?.focus({ preventScroll: true });
        }
      }}>
      <div ref={track} className="showcase-track" role="group" aria-label="Project slides" tabIndex={0}
        onScroll={({ currentTarget }) => {
          if (!last || !currentTarget.clientWidth) return;
          const index = Math.round(currentTarget.scrollLeft / slideWidth(currentTarget, last));
          setCurrent(Math.max(0, Math.min(last, index)));
        }}>
        {Children.map(children, (child, index) => (
          <div className="slide-frame" inert={current !== index}>{child}</div>
        ))}
      </div>
      {last > 0 && (
        <div className="showcase-controls">
          <span className="slide-count" aria-live="polite" aria-atomic="true">
            <strong>{formatSlideNumber(current + 1)}</strong> / {formatSlideNumber(titles.length)}
            <span className="visually-hidden"> {titles[current]}</span>
          </span>
          <div className="slide-steps">
            {titles.map((title, index) => (
              <button key={title} aria-label={`Show ${title}`} aria-current={index === current ? "step" : undefined}
                onClick={() => goTo(index)} />
            ))}
          </div>
          <button className="icon-button" aria-label="Previous project" aria-disabled={current === 0}
            onClick={() => goTo(current - 1)}><Icon name="back" /></button>
          <button className="icon-button" aria-label="Next project" aria-disabled={current === last}
            onClick={() => goTo(current + 1)}><Icon name="right" /></button>
        </div>
      )}
    </div>
  );
}
