import { useId } from "react";

// Inline artwork from src/app/icon.svg. Each copy needs its own gradient ID.
export default function BrandMark() {
  const gradient = useId();

  return (
    <>
      <defs>
        <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#E2BEFC" />
          <stop offset=".49" stopColor="#C68AF0" />
          <stop offset="1" stopColor="#9650D2" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="6" fill="#101412" />
      <g transform="translate(20 20) scale(0.92) translate(-20 -20)" fillRule="evenodd">
        <path d="M5 4 14.5 12H25.5L35 4 38 27.5 30 36H10L2 27.5Z M8 20 15.5 22.6 17 27 9.5 25Z M32 20 24.5 22.6 23 27 30.5 25Z"
          fill={`url(#${gradient})`} />
      </g>
    </>
  );
}
