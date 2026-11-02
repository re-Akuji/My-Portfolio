import Image from "next/image";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  year: number;
  githubUrl: string;
  image?: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-visual">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(max-width: 850px) 100vw, 45vw"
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

      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          <time dateTime={String(project.year)}>{project.year}</time>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <ul
          className="project-tech-list"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
        >
          View source <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
