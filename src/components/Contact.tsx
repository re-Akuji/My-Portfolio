import SectionLayout from "./SectionLayout";

const contactLinks = [
  { label: "Email", href: "mailto:garcia.rujmichael@gmail.com" },
  { label: "Facebook", href: "https://www.facebook.com/ruj.garcia/" },
  { label: "GitHub", href: "https://github.com/re-Akuji" },
];

export default function Contact() {
  return (
    <SectionLayout
      id="contact"
      label="Contact"
      title="Get in touch"
    >
      <ul className="contact-links">
        {contactLinks.map(({ label, href }) => (
          <li key={label}>
            <a
              className="contact-link"
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </SectionLayout>
  );
}
