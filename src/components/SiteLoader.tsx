"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

const minWait = 1_500;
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
      <svg className="loader-stack" viewBox="0 0 320 192" fill="none" aria-hidden="true">
        <defs>
          <pattern id="loader-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1" fill="var(--line)" />
          </pattern>
          <g id="loader-plate" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M-64 0v7q0 2 3 4l56 28q5 2 10 0l56-28q3-2 3-4V0" fill="var(--deep)" />
            <path d="M0 32v8m-56-32 5 2.5m4 2 5 2.5" />
            <path d="M-61-3-5-31q5-2 10 0L61-3q6 3 0 6L5 31q-5 2-10 0L-61 3q-6-3 0-6Z"
              fill="color-mix(in srgb, currentColor 12%, var(--background-alt))" />
          </g>
        </defs>
        <rect className="dot-field" width="320" height="192" fill="url(#loader-dots)" />
        <path d="M43 24h10m-5-5v10M267 24h10m-5-5v10M43 168h10m-5-5v10M267 168h10m-5-5v10"
          stroke="var(--muted)" opacity=".7" />
        <path d="M96 56v72m128-72v72" stroke="var(--muted)" strokeDasharray="3 5" />
        <use className="loader-layer" href="#loader-plate" x="160" y="128" />
        <use className="loader-layer" href="#loader-plate" x="160" y="92" />
        <use className="loader-layer" href="#loader-plate" x="160" y="56" />
        <path d="m147 53-7 4 9 4m22-10 9 4-7 4m-19 5 12-16"
          stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="brand" aria-hidden="true"><span>akuji<span>.</span></span></span>
      <span role="status">Loading portfolio</span>
    </dialog>
  );
}
