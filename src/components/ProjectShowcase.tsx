"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const SHOWCASE_MEDIA =
  "(min-width: 1101px) and (min-height: 640px) and (any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function ProjectShowcase({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || count < 2 || !CSS.supports("animation-timeline", "scroll()")) return;

    const media = window.matchMedia(SHOWCASE_MEDIA);
    let target = container.scrollLeft;
    let position = 0;
    let frame = 0;
    let lastTime = 0;
    const projectStep = () => (container.scrollWidth - container.clientWidth) / (count - 1);
    let step = projectStep();
    let pendingFocus: HTMLElement | null = null;
    let gestureTimer: ReturnType<typeof setTimeout> | undefined;
    let gestureAxis: "x" | "y" | null = null;
    let gestureStart = 0;

    // Use the stationary screenshot slot, not the sliding/fading event target.
    const isOverScreenshot = (event: MouseEvent) => {
      const slot = container.querySelector<HTMLElement>(".project-visual-slot");
      const bar = slot?.querySelector<HTMLElement>(".project-window-bar");
      if (!slot || !bar) return false;
      const bounds = slot.getBoundingClientRect();
      return event.clientX >= bounds.left && event.clientX <= bounds.right
        && event.clientY >= bounds.top + bar.offsetHeight + 1 && event.clientY <= bounds.bottom;
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pendingFocus = null;
      clearTimeout(gestureTimer);
      gestureAxis = null;
      target = position = container.scrollLeft;
    };

    const animate = (time: number) => {
      const elapsed = Math.min(time - lastTime, 64);
      lastTime = time;
      // Time-based easing stays consistent across different refresh rates.
      position += (target - position) * (1 - Math.exp(-elapsed / 220));
      if (Math.abs(target - position) < 0.5) {
        container.scrollLeft = target;
        position = target;
        frame = 0;
        pendingFocus?.focus({ preventScroll: true });
        pendingFocus = null;
        return;
      }
      container.scrollLeft = position;
      frame = requestAnimationFrame(animate);
    };

    const moveTo = (next: number) => {
      target = Math.max(0, Math.min(container.scrollWidth - container.clientWidth, next));
      if (!frame) {
        position = container.scrollLeft;
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    };

    // Preserve the selected project when the available width or motion mode changes.
    const syncMode = () => {
      const index = step ? Math.round(target / step) : 0;
      stop();
      if (media.matches) container.dataset.scrollShowcase = "";
      else delete container.dataset.scrollShowcase;
      step = projectStep();
      container.scrollLeft = target = position = index * step;
    };

    const onWheel = (event: WheelEvent) => {
      if (!media.matches || event.ctrlKey) return;
      if (!isOverScreenshot(event)) return;

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientWidth : 1;
      if (!event.deltaX && !event.deltaY) return;
      if (!gestureAxis) {
        gestureAxis = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? "x" : "y";
        gestureStart = target;
      }
      const direction = gestureAxis === "x" ? event.deltaX : event.deltaY;
      const delta = direction * unit * 0.45;
      const maximum = container.scrollWidth - container.clientWidth;
      // Hand scrolling back to the page once the first/last project is reached.
      if ((delta < 0 && position <= 0.5) || (delta > 0 && position >= maximum - 0.5)) {
        clearTimeout(gestureTimer);
        gestureAxis = null;
        return;
      }
      event.preventDefault();
      pendingFocus = null;
      moveTo(target + delta);
      clearTimeout(gestureTimer);
      gestureTimer = setTimeout(() => {
        gestureAxis = null;
        const travel = target - gestureStart;
        let index = Math.round(target / step);
        // A short two-finger swipe should not get stuck in a timeline hold.
        if (Math.abs(travel) >= 12 && index === Math.round(gestureStart / step)) {
          index += Math.sign(travel);
        }
        moveTo(index * step);
      }, 180);
    };

    const onClick = (event: MouseEvent) => {
      if (!media.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>(".project-jump-animated")
        : null;
      if (!link) return;
      const anchors = Array.from(container.querySelectorAll(".project-scroll-targets span"));
      const index = anchors.findIndex((anchor) => `#${anchor.id}` === link.hash);
      if (index < 0) return;
      event.preventDefault();
      clearTimeout(gestureTimer);
      gestureAxis = null;
      pendingFocus = document.activeElement === link
        ? container.querySelectorAll<HTMLElement>(".project-progress")[index] ?? null
        : null;
      moveTo(index * step);
    };

    // The native swipe layout scrolls without the wheel animation.
    const onScroll = () => {
      // A resize can dispatch scroll before ResizeObserver updates the step.
      if (!media.matches && step === projectStep()) target = position = container.scrollLeft;
    };

    syncMode();
    const observer = new ResizeObserver(() => {
      if (step !== projectStep()) syncMode();
    });
    observer.observe(container);
    container.addEventListener("scroll", onScroll);
    media.addEventListener("change", syncMode);
    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", onScroll);
      stop();
      delete container.dataset.scrollShowcase;
      media.removeEventListener("change", syncMode);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("click", onClick);
    };
  }, [count]);

  return (
    <div ref={containerRef} className="project-list" style={{ "--project-count": count } as CSSProperties}>
      <div className="project-scroll-track">{children}</div>
    </div>
  );
}
