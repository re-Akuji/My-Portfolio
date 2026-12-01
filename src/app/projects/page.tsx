import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import ProjectShowcase from "@/components/ProjectShowcase";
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
        <ProjectShowcase count={projects.length}>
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
    </>
  );
}
