import ProjectCard, { type Project } from "@/components/ProjectCard";
import SectionLayout from "./SectionLayout";

const projects: Project[] = [
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description: "A personal finance tracking application.",
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/expense-tracker",
  },
  {
    id: "lost-and-found",
    title: "Lost & Found",
    description: "A lost and found management project.",
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/lost-and-found",
  },
];

export default function Projects() {
  return (
    <SectionLayout id="projects" number="02" label="PROJECTS" title="Projects">
      <p>
        A collection of applications I&apos;ve built while exploring software
        development.
      </p>

      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionLayout>
  );
}
