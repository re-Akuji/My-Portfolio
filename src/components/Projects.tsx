import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="projects-preview"
      aria-labelledby="projects-title"
    >
      <header className="projects-intro">
        <p className="section-label">Selected work</p>
        <div className="section-content">
          <h2 id="projects-title">Projects</h2>
          <p>Expense tracking and community lost-and-found, built as full-stack apps.</p>
        </div>
        <Link className="all-projects-link" href="/projects">
          View all projects <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="project-preview-grid">
        {projects.map((project, index) => (
          <Link
            key={project.id}
            href="/projects"
            className="project-preview-card"
            aria-label={`Open the project showcase, starting with ${project.title}`}
          >
            <div className="project-preview-image">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} application preview`}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1104px) calc(92vw - 248px), calc(50vw - 140px - min(4vw, 72px))"
                  className="project-preview-screenshot"
                />
              ) : (
                <span className="project-preview-placeholder">{project.title}</span>
              )}
            </div>

            <div className="project-preview-content">
              <div className="project-preview-meta">
                <span className="project-preview-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{project.category}</span>
                <time dateTime={String(project.year)}>{project.year}</time>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-preview-footer">
                <ul aria-label={`${project.title} technologies`}>
                  {project.technologies.slice(0, 3).map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                  {project.technologies.length > 3 && (
                    <li>+{project.technologies.length - 3}</li>
                  )}
                </ul>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
