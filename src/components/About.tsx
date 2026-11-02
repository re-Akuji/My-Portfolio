import SectionLayout from "./SectionLayout";

const services = [
  {
    title: "Frontend development",
    description: "Build responsive and user-friendly interfaces using React.",
  },
  {
    title: "Backend development",
    description:
      "Develop APIs, server-side logic, and application features using Node.js and Express.js.",
  },
  {
    title: "Laravel development",
    description: "Build web applications and backend systems using Laravel.",
  },
  {
    title: "Database management",
    description: "Design and manage databases using MySQL and Supabase.",
  },
  {
    title: "Deployment",
    description: "Deploy and maintain web applications using Vercel.",
  },
];

export default function About() {
  return (
    <SectionLayout id="about" number="02" label="ABOUT" title="About me.">
      <div className="about-intro">
        <p className="about-lead">
          I&apos;m a <strong>Full-Stack Web Developer</strong> specializing in
          building responsive, functional, and user-friendly web applications.
        </p>

        <p>
          I work on both frontend and backend development, turning ideas into
          practical web solutions. My technical skills include <strong>React.js,
          Next.js, Node.js, Express.js, Laravel, MySQL, and Supabase</strong>, as
          well as deploying applications using <strong>Vercel</strong>.
        </p>
      </div>

      <div className="about-services">
        <h3 id="about-services-title">Here&apos;s how I can help you</h3>
        <ul aria-labelledby="about-services-title">
          {services.map((service, index) => (
            <li key={service.title}>
              <span className="about-service-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="about-outlook">
        <h3>How I work</h3>
        <p>
          I value clean code, continuous learning, clear communication, and
          delivering work that meets project requirements. I&apos;m always willing
          to learn new tools and improve my skills to find the best solutions for
          each project.
        </p>
        <p>
          Whether you need help building a website, developing an API, connecting
          a database, or improving an existing application, I&apos;m ready to help.
        </p>
        <a href="#contact" className="action-link about-contact-link">
          Let&apos;s bring your ideas to life <span aria-hidden="true">↗</span>
        </a>
      </div>
    </SectionLayout>
  );
}
