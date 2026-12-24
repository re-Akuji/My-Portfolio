"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";

const minWait = 2_500;
const maxWait = 12_000;
const loaderStyle = { "--loader-limit": `${maxWait}ms` } as CSSProperties;

export default function SiteLoader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<"loading" | "ready" | "done">("loading");
  const done = phase === "done";

  useEffect(() => {
    const screen = dialog.current;
    // The CSS timeout may already have exposed the page before hydration.
    if (!screen || done || getComputedStyle(screen).visibility === "hidden") return;

    const controller = new AbortController();
    const { signal } = controller;

    // Keep focus out of the covered page while its resources load.
    screen.showModal();
    const minimumDuration = new Promise<void>((resolve) => {
      // Give the browser a frame to paint the loader before starting the minimum.
      let timer: number;
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          timer = window.setTimeout(resolve, minWait);
        });
      });
      signal.addEventListener("abort", () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
      }, { once: true });
    });

    async function finish() {
      await Promise.allSettled([
        minimumDuration,
        document.fonts.ready,
        ...Array.from(document.images, (image) => image.decode()),
      ]);
      if (!signal.aborted) setPhase("ready");
    }

    const timeout = window.setTimeout(() => setPhase("done"), maxWait);
    if (document.readyState === "complete") void finish();
    else window.addEventListener("load", finish, { once: true, signal });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
      screen.close();
    };
  }, [done]);

  if (done) return null;

  return (
    <dialog ref={dialog} className="site-loader" style={loaderStyle} data-phase={phase} aria-label="Loading portfolio"
      onCancel={() => setPhase("done")}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPhase("done");
      }}>
      <svg className="loader-art" viewBox="0 0 320 192" fill="none" aria-hidden="true">
        <defs>
          <pattern id="loader-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1" fill="var(--line)" />
          </pattern>
        </defs>
        <rect className="dot-field" width="320" height="192" fill="url(#loader-dots)" />
        <path d="M43 24h10m-5-5v10M267 24h10m-5-5v10M43 168h10m-5-5v10M267 168h10m-5-5v10"
          stroke="var(--muted)" opacity=".7" />
        <svg x="80" y="16" width="160" height="160" viewBox="0 0 40 40">
          <BrandMark />
        </svg>
      </svg>
      <span className="brand" aria-hidden="true"><span>akuji<span>.</span></span></span>
      <span role="status">Loading portfolio</span>
    </dialog>
  );
}
