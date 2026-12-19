import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import Icon from "./Icon";

export function Technologies({ project }: { project: Project }) {
  return (
    <ul className="technologies" aria-label={`${project.title} technologies`}>
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" id={`project-${project.id}`} aria-labelledby={`${project.id}-title`}>
      <Link href={`/projects/${project.id}`} className="project-link">
        <div className="preview">
          {project.image ? (
            <Image src={project.image} alt="" fill loading="eager"
              sizes="(max-width: 760px) 92vw, (max-width: 1320px) 43vw, 560px" />
          ) : (
            <Icon name="terminal" />
          )}
        </div>
        <p className="project-meta">{project.category} / <time>{project.year}</time></p>
        <h2 id={`${project.id}-title`}>{project.title} <Icon name="external" /></h2>
      </Link>
      <p>{project.description}</p>
      <Technologies project={project} />
      <details className="project-notes">
        <summary>Features and implementation</summary>
        <ul className="features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <h3>How it works</h3>
        {project.implementation.map((detail) => <p key={detail}>{detail}</p>)}
        {project.challenges.length > 0 && <h3>Deployment</h3>}
        {project.challenges.map((detail) => <p key={detail}>{detail}</p>)}
      </details>
      <div className="actions">
        <Link className="text-link" href={`/projects/${project.id}`} aria-label={`View project: ${project.title}`}>
          View project <Icon name="right" />
        </Link>
        <a className="text-link source" href={project.githubUrl} target="_blank" rel="noopener noreferrer"
          aria-label={`View ${project.title} source on GitHub`}>
          <Icon name="github" /> Source
        </a>
      </div>
    </article>
  );
}
