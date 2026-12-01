import SectionLayout from "./SectionLayout";

export default function About() {
  return (
    <SectionLayout id="about" label="Background" title="About me">
      <div className="about-intro">
        <p className="about-lead">
          I&apos;m Ruj, a full-stack web developer working across interfaces,
          APIs, and relational data.
        </p>

        <p>
          I pay attention to the behavior behind the screen: a date filter
          should show the right spending total, and shared lost-and-found
          listings should keep personal contact details private.
        </p>
      </div>
    </SectionLayout>
  );
}
