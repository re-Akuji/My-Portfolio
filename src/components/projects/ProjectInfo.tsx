import type { Project } from "@/data/projects";
import Icon from "@/components/Icon";

export function ProjectMeta({ project }: { project: Project }) {
  return <p className="project-meta">{project.category} / <time>{project.year}</time></p>;
}

export function Technologies({ project }: { project: Project }) {
  return (
    <ul className="technologies" aria-label={`${project.title} technologies`}>
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

export function ProjectExternalLink({ project, primary = false }: { project: Project; primary?: boolean }) {
  const { githubUrl, liveUrl, title } = project;
  const href = githubUrl || liveUrl;
  if (!href) return null;

  const label = githubUrl
    ? (primary ? "View on GitHub" : "Source")
    : (primary ? "View Live Demo" : "Live Demo");
  const ariaLabel = githubUrl && !primary
    ? `View ${title} source on GitHub`
    : `${label}: ${title} (new tab)`;

  return (
    <a className={primary ? "button primary" : "text-link source"} href={href}
      target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
      <Icon name={githubUrl ? "github" : "external"} /> {label}
    </a>
  );
}
