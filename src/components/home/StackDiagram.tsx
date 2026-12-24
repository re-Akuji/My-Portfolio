import type { CSSProperties } from "react";

// Draw from back to front so the plates overlap in the correct order.
const layers = [
  { label: "Database", y: 356, id: "database" },
  { label: "Backend", y: 230, id: "backend" },
  { label: "Frontend", y: 104, id: "frontend" },
];

export default function StackDiagram() {
  return (
    <svg className="stack-diagram" viewBox="0 0 560 480" role="group"
      aria-label="Web application architecture. A frontend interface connects to a backend service backed by a database."
      strokeLinejoin="round" strokeLinecap="round" fill="none">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.05" fill="var(--line)" />
        </pattern>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5 5 0" stroke="currentColor" strokeOpacity=".35" />
        </pattern>
        <path id="plane" d="M-157-6-12-80Q0-86 12-80L157-6Q169 0 157 6L12 80Q0 86-12 80L-157 6Q-169 0-157-6Z" />
        <path id="rim" d="M-163 0v16q0 3 6 6l145 74q12 6 24 0l145-74q6-3 6-6V0" />
        <g id="plate" stroke="currentColor" strokeWidth="1.4">
          <use href="#rim" fill="var(--deep)" />
          <path d="M0 83v16l157-77q6-3 6-6V0Z" fill="url(#hatch)" stroke="none" />
          <use href="#plane" fill="var(--background-alt)" />
          <use href="#plane" fill="currentColor" fillOpacity=".06" stroke="none" />
          <path d="M-145 21l10 5m6 3 10 5" strokeWidth="3" />
          <path d="M-107 40l20 10" strokeWidth="3" opacity=".55" />
          <path d="M0 83v15" />
          {[-140, 140].map((x) => <ellipse key={x} cx={x} rx="3" ry="1.5" />)}
        </g>
        <g id="frontend-art" transform="matrix(.81 -.413 1 .51 0 0)" stroke="currentColor">
          <rect x="-86" y="-62" width="172" height="124" rx="8" fill="var(--background)" fillOpacity=".55" strokeWidth="2" />
          <path d="M-86-38H86" strokeWidth="2" />
          <path d="M-74-50h.1m10 0h.1m10 0h.1" strokeWidth="5" />
          <path d="M-24-6-44 12l20 18M24-6l20 18-20 18M9-14-9 38" strokeWidth="7" />
        </g>
        <g id="backend-art" transform="translate(0 26)" stroke="currentColor">
          <g transform="scale(1 .51) rotate(45)" strokeWidth="2">
            <rect x="-46" y="-46" width="92" height="92" rx="8" fill="var(--deep)" />
            <rect x="-34" y="-34" width="68" height="68" rx="5" fill="currentColor" fillOpacity=".2" />
            {[0, 90, 180, 270].map((angle) => (
              <path key={angle} transform={`rotate(${angle})`}
                d="M-30-46v-18h-15v-12m30 30v-31M0-46v-45m15 45v-31m15 31v-18h15v-12" />
            ))}
          </g>
          <text y="5" textAnchor="middle" transform="skewY(-26) skewX(45) scale(1 .8)"
            fill="currentColor" stroke="none" fontSize="22" fontWeight="600">API</text>
        </g>
        <g id="database-art" stroke="currentColor" strokeWidth="1.6" transform="translate(0 20)">
          <path d="m-44 1-32-16h-26m146 16 32-16h26M-44 15h-28m116 0h28" />
          {[-1, 1].map((sign) => (
            <g key={sign}>
              <ellipse cx={sign * 106} cy="-15" rx="4" ry="2.2" />
              <ellipse cx={sign * 76} cy="15" rx="4" ry="2.2" />
            </g>
          ))}
          <path d="M-44-18v40a44 16 0 0 0 88 0v-40" fill="var(--deep)" />
          <path d="M-44 2a44 16 0 0 0 88 0" />
          <ellipse cy="-18" rx="44" ry="16" fill="var(--surface)" />
          <path d="M-30 2h.1M-30 22h.1" strokeWidth="4" />
        </g>
      </defs>

      <rect className="dot-field" width="100%" height="100%" fill="url(#dots)" />
      <g stroke="var(--muted)" opacity=".7">
        <path d="M35 40h10m-5-5v10m395-5h10m-5-5v10M35 440h10m-5-5v10m395-5h10m-5-5v10" />
        <path strokeDasharray="3 6" d="M57 110v260M383 110v260M220 28v422" />
      </g>
      {layers.map(({ y, label, id }) => (
        <g key={id} transform={`translate(220 ${y})`} className="diagram-layer"
          role="group" aria-label={label} tabIndex={0}>
          {/* Keep the original footprint under the pointer as the plate lifts. */}
          <use href="#plate" opacity="0" />
          <g className="diagram-platform">
            <use href="#plate" />
            <use className="diagram-focus" href="#plane" transform="scale(.94 .9)"
              stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <use href={`#${id}-art`} />
            <g className="diagram-callout" pointerEvents="none" aria-hidden="true">
              <path className="diagram-trace" pathLength="1" d="M98-7h75l29-29h6"
                stroke="currentColor" strokeWidth="1.25" />
              <circle cx="98" cy="-7" r="4" fill="currentColor" />
              <g transform="translate(218 -31)" fill="var(--foreground)" fontSize="16"
                style={{ "--letters": label.length } as CSSProperties}>
                <text>{Array.from(label, (letter, index) => (
                  <tspan key={index} style={{ "--index": index } as CSSProperties}>{letter}</tspan>
                ))}</text>
                <rect className="diagram-caret" y="-.8em" width=".1em" height=".95em" />
              </g>
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
