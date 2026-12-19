import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import Icon from "./Icon";
import { Technologies } from "./ProjectCard";
import ProjectShowcase from "./ProjectShowcase";

export default function Projects() {
  if (!projects.length) return null;

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <header className="section-heading">
        <h2 id="projects-title">Selected projects</h2>
        <Link className="text-link" href="/projects">View all projects <Icon name="right" /></Link>
      </header>
      <ProjectShowcase titles={projects.map(({ title }) => title)}>
        {projects.map((project) => (
          <article className="showcase-slide" key={project.id} id={`project-${project.id}`}
            aria-labelledby={`${project.id}-title`}>
            <div className="slide-copy">
              <p className="project-meta">{project.category} / <time>{project.year}</time></p>
              <h3 id={`${project.id}-title`}>{project.title}</h3>
              <p>{project.description}</p>
              <Technologies project={project} />
              <div className="actions">
                <Link className="button primary" href={`/projects/${project.id}`}>View project <Icon name="right" /></Link>
                <a className="text-link source" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" /> Source
                </a>
              </div>
            </div>
            <Link className="project-window" href={`/projects/${project.id}`}
              aria-label={`Open ${project.title} project details`}>
              <span className="window-bar" aria-hidden="true">
                <span className="window-dots" /> /projects/{project.id} <Icon name="external" />
              </span>
              <div className="preview">
                {project.image ? (
                  <Image src={project.image} alt="" fill loading="eager"
                    sizes="(max-width: 760px) 90vw, (max-width: 1400px) 47vw, 650px" />
                ) : <Icon name="terminal" />}
              </div>
            </Link>
          </article>
        ))}
      </ProjectShowcase>
    </section>
  );
}
