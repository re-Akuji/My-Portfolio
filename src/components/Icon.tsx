const paths = {
  hero: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z",
  projects: "M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20",
  about: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  stack: "m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5",
  contact: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 6l10 7L22 6",
  send: "M21 3 3 10l8 3 3 8 7-18ZM11 13 21 3",
  copy: "M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2ZM15 5V4q0-2-2-2H5q-2 0-2 2v9q0 2 2 2",
  check: "m4 12 5 5L20 6",
  external: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  right: "M3 12h18m-7-7 7 7-7 7",
  chevron: "m9 5 7 7-7 7",
  back: "M21 12H3m7-7-7 7 7 7",
  menu: "M3 8h18M3 16h18",
  close: "m5 5 14 14M19 5 5 19",
  terminal: "m3 5 7 7-7 7m10 0h8",
  github: "M9 22v-4a4 4 0 0 1 1-2.8c-4.1-.5-7-1.8-7-6.2 0-1.4.5-2.6 1.4-3.5C4 4.6 4 3 4.6 2c1.7 0 3.2.8 4.1 1.5a14 14 0 0 1 6.6 0C16.2 2.8 17.7 2 19.4 2c.6 1 .6 2.6.2 3.5A5 5 0 0 1 21 9c0 4.4-2.9 5.7-7 6.2a4 4 0 0 1 1 2.8v4M9 19c-5 1.7-4-2.3-7-3",
};

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
