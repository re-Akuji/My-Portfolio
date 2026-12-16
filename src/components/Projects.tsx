import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import ProjectShowcase from "@/components/ProjectShowcase";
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

      <ProjectShowcase count={projects.length}>
        <div className="project-scroll-targets" aria-hidden="true">
          {projects.map((project, index) => (
            <span
              key={project.id}
              id={`project-position-${project.id}`}
              style={{ left: `${(index / projects.length) * 100}%` }}
            />
          ))}
        </div>
        <div className="project-stage">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              projects={projects}
            />
          ))}
        </div>
      </ProjectShowcase>
    </section>
  );
}
