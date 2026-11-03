import Link from "next/link";
import Image from "next/image";
import SectionLayout from "./SectionLayout";

export default function Hero() {
  return (
    <SectionLayout
      id="hero"
      variant="hero"
      label="RUJ MICHAEL GARCIA / PORTFOLIO 2026"
      title={
        <>
          Building softwares with <span>PURPOSE.</span>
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
        I build practical web applications that make everyday tasks simpler,
        combining modern technology with thoughtful user experiences.
      </p>

      <Link href="#projects" className="action-link">
        Explore my work ↗
      </Link>
    </SectionLayout>
  );
}
