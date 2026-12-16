import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  projects: Project[];
};

export default function ProjectCard({ project, index, projects }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  // One track width per handoff, with a steady hold at either end. Keep these
  // ranges aligned with the track height and anchor positions in Projects.
  const transitions = Math.max(1, projects.length - 1);
  const scrollRange = {
    "--enter-start": `${(Math.max(0, index - 0.75) / transitions) * 100}%`,
    "--enter-end": `${(Math.max(0, index - 0.25) / transitions) * 100}%`,
    "--exit-start": `${(Math.min(transitions, index + 0.25) / transitions) * 100}%`,
    "--exit-end": `${(Math.min(transitions, index + 0.75) / transitions) * 100}%`,
  } as CSSProperties;

  return (
    <article
      id={`project-${project.id}`}
      className="project-card"
      style={scrollRange}
      aria-labelledby={`project-${project.id}-title`}
    >
      <div className="project-info">
        <div className="project-meta">
          <span><span className="project-index">{number}</span> / {project.category}</span>
          <time dateTime={String(project.year)}>{project.year}</time>
        </div>

        <h3 id={`project-${project.id}-title`}>{project.title}</h3>

        <p>{project.description}</p>

        <ul
          className="project-tech-list"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-card-actions">
          <Link
            href={`/projects/${project.id}`}
            aria-label={`View project: ${project.title}`}
          >
            View project <span aria-hidden="true">↗</span>
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            View source <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="project-visual-slot">
        <Link
          href={`/projects/${project.id}`}
          className="project-visual"
          aria-label={`View ${project.title} project details`}
        >
          <span className="project-window-bar" aria-hidden="true">
            <span className="project-window-mark">···</span>
            <span>/projects/{project.id}</span>
            <span>↗</span>
          </span>
          <div className="project-image-frame">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1100px) 70vw, 45vw"
                className="project-screenshot"
              />
            ) : (
              <div className="project-visual-placeholder" aria-hidden="true">
                <span className="project-visual-label">
                  SELECTED WORK / {project.year}
                </span>

                <strong>{project.title}</strong>
              </div>
            )}
          </div>
        </Link>
      </div>

      <nav className="project-progress" tabIndex={-1} aria-label={`${project.title}: browse projects`}>
        <div className="project-progress-label">
          <span><strong>{number}</strong> / {String(projects.length).padStart(2, "0")}</span>
          <span>Scroll to explore <span aria-hidden="true">←</span></span>
        </div>
        <ol>
          {projects.map((item, itemIndex) => (
            <li key={item.id}>
              <a
                className="project-jump-static"
                href={`#project-${item.id}`}
                aria-label={`Go to project ${itemIndex + 1}: ${item.title}`}
                aria-current={item.id === project.id ? "step" : undefined}
              >
                <span aria-hidden="true">{String(itemIndex + 1).padStart(2, "0")}</span>
              </a>
              <a
                className="project-jump-animated"
                href={`#project-position-${item.id}`}
                aria-label={`Go to project ${itemIndex + 1}: ${item.title}`}
                aria-current={item.id === project.id ? "step" : undefined}
              >
                <span aria-hidden="true">{String(itemIndex + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="project-pagination">
          {[
            { label: "Previous", destination: projects[index - 1], arrow: "←" },
            { label: "Next", destination: projects[index + 1], arrow: "→" },
          ].map(({ label, destination, arrow }) => (
            <div key={label}>
              {destination ? (
                ["static", "animated"].map((mode) => (
                  <a
                    key={mode}
                    className={`project-jump-${mode}`}
                    href={`#project-${mode === "animated" ? "position-" : ""}${destination.id}`}
                    aria-label={`${label} project: ${destination.title}`}
                  >
                    {label === "Previous" && <span aria-hidden="true">{arrow}</span>}
                    {label}
                    {label === "Next" && <span aria-hidden="true">{arrow}</span>}
                  </a>
                ))
              ) : (
                <span className="project-pagination-disabled" aria-disabled="true">
                  {label === "Previous" && <span aria-hidden="true">{arrow}</span>}
                  {label}
                  {label === "Next" && <span aria-hidden="true">{arrow}</span>}
                </span>
              )}
            </div>
          ))}
        </div>
      </nav>
    </article>
  );
}
