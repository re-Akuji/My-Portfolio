import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import Icon from "@/components/Icon";

export const metadata = { title: "All projects | Ruj Michael Garcia" };

export default function ProjectsPage() {
  return (
    <section className="archive">
      <Link href="/#projects" className="text-link"><Icon name="back" /> Back to selected projects</Link>
      <h1>All projects</h1>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
