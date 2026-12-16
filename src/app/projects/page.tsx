import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <header className="all-projects-header">
        <Link href="/#projects" className="project-back-link">
          <span aria-hidden="true">←</span> Back to selected work
        </Link>
        <div className="all-projects-heading">
          <div>
            <p className="section-label">Project archive · {String(projects.length).padStart(2, "0")}</p>
            <h1>All projects</h1>
          </div>
          <p>Browse the work, then open a project for its features and implementation details.</p>
        </div>
      </header>

      <section className="all-projects-showcase" aria-label="Project showcase">
        <div className="project-preview-grid">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="project-preview-card"
              aria-labelledby={`project-${project.id}-title`}
            >
              <Link
                href={`/projects/${project.id}`}
                className="project-preview-link"
                aria-label={`View project: ${project.title}`}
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
                <div className="project-preview-meta">
                  <span className="project-preview-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{project.category}</span>
                  <time dateTime={String(project.year)}>{project.year}</time>
                </div>
                <h2 id={`project-${project.id}-title`}>
                  {project.title} <span aria-hidden="true">↗</span>
                </h2>
              </Link>

              <div className="project-preview-content">
                <p>{project.description}</p>
                <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>

                <h3>Key features</h3>
                <ul className="project-detail-list">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>

                <h3>How it works</h3>
                {project.implementation.map((detail) => <p key={detail}>{detail}</p>)}

                {project.challenges.length > 0 && (
                  <>
                    <h3>Operational note</h3>
                    {project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)}
                  </>
                )}
              </div>

              <div className="project-preview-footer">
                <Link href={`/projects/${project.id}`} className="action-link">
                  View project <span aria-hidden="true">↗</span>
                </Link>
                <a
                  className="action-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  View source <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
