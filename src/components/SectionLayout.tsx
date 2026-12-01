import type { ReactNode } from "react";

type SectionLayoutProps = {
  id: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
} & (
  | { variant?: "content"; number?: string }
  | { variant: "hero"; aside: ReactNode }
);

export default function SectionLayout(props: SectionLayoutProps) {
  const { id, label, title, children } = props;

  if (props.variant === "hero") {
    return (
      <section id={id} className="hero" aria-labelledby={`${id}-title`}>
        <div className="hero-copy">
          <p className="eyebrow">{label}</p>
          <h1 id={`${id}-title`} className="hero-title">
            {title}
          </h1>
          {children}
        </div>

        {props.aside}
      </section>
    );
  }

  return (
    <section
      id={id}
      className="content-section"
      aria-labelledby={`${id}-title`}
    >
      <p className="section-label">
        {props.number ? `${props.number} / ` : ""}{label}
      </p>

      <div className="section-content">
        <h2 id={`${id}-title`}>{title}</h2>

        {children}
      </div>
    </section>
  );
}
