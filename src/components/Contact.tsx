import SectionLayout from "./SectionLayout";

export default function Contact() {
  return (
    <SectionLayout
      id="contact"
      number="04"
      label="CONTACT"
      title="Let's connect."
    >
      <p>Explore my work and connect with me through Github.</p>

      <a
        href="https://github.com/re-Akuji"
        target="_blank"
        rel="noopener noreferrer"
        className="action-link"
      >
        Visit GitHub ↗
      </a>
    </SectionLayout>
  );
}
