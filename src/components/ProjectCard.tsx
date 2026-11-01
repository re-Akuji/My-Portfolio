export type Project = {
  id: string;
  title: string;
  description: string;
  year: number;
  githubUrl: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h3>{project.title}</h3>
        <time dateTime={String(project.year)}>{project.year}</time>
      </div>

      <p>{project.description}</p>

      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View source for ${project.title}`}
      >
        View source <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
