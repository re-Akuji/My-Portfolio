import { email, socials } from "@/data/contact";
import CopyEmail from "./CopyEmail";
import Icon from "@/components/Icon";

export default function Contact() {
  return (
    <section id="contact" className="content-section" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p>For work inquiries and collaborations</p>
      </div>
      <div className="contact-details">
        <div className="email-row">
          <a className="email" href={`mailto:${email}`}>{email}</a>
          <CopyEmail />
        </div>
        <div className="actions">
          {socials.map(({ name, icon, href }) => (
            <a key={name} className="text-link" href={href} target="_blank" rel="noopener noreferrer">
              <svg className="mark" aria-hidden="true"><use href={`/marks.svg#${icon}`} /></svg>
              {name} <Icon name="external" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
