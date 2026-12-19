import type { ReactNode } from "react";

type SectionLayoutProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function SectionLayout({ id, title, children }: SectionLayoutProps) {
  return (
    <section id={id} className="content-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  );
}
