import ProjectCard from "@/components/ProjectCard";
import ProjectShowcase from "@/components/ProjectShowcase";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="projects-showcase" aria-labelledby="projects-title">
      <header className="projects-intro">
        <p className="section-label">01 / SELECTED WORK</p>
        <div className="section-content">
          <h2 id="projects-title">Projects</h2>
          <p>
            A collection of applications I&apos;ve built while exploring software
            development.
          </p>
        </div>
      </header>

      <ProjectShowcase count={projects.length}>
        {/* Stable positions for the showcase's project navigation. */}
        <div className="project-scroll-targets" aria-hidden="true">
          {projects.map((project, index) => (
            <span
              key={project.id}
              id={`project-position-${project.id}`}
              style={{ top: `${index * 100}svh` }}
            />
          ))}
        </div>
        <div className="project-stage">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} projects={projects} />
          ))}
        </div>
      </ProjectShowcase>
    </section>
  );
}
