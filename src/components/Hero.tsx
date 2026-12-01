import Link from "next/link";
import Image from "next/image";
import SectionLayout from "./SectionLayout";

export default function Hero() {
  return (
    <SectionLayout
      id="hero"
      variant="hero"
      label="Ruj Michael Garcia"
      title={
        <>
          I build
          <br />
          web apps.
        </>
      }
      aside={
        <div className="hero-portrait">
          <Image
            src="/images/profile.jpg"
            alt="Portrait of Ruj Garcia"
            width={600}
            height={600}
            sizes="(max-width: 768px) 340px, (max-width: 1100px) 40vw, 420px"
            loading="eager"
            className="hero-image"
          />
        </div>
      }
    >
      <p className="hero-description">
        My work includes a date-based expense tracker and a community
        lost-and-found app that keeps personal contact details out of shared
        listings.
      </p>

      <Link href="#projects" className="action-link">
        View selected work
      </Link>
    </SectionLayout>
  );
}
