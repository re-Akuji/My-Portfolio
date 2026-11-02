import ProjectCard, { type Project } from "@/components/ProjectCard";
import SectionLayout from "./SectionLayout";

const projects: Project[] = [
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description:
      "A full-stack expense management application for recording daily transactions, organizing spending by category, and reviewing expenses by date.",
    category: "Full-stack application",
    technologies: ["React", "Vite", "Laravel", "MySQL"],
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/expense-tracker",
    image: "/images/expense-tracker.jpg",
  },
  {
    id: "lost-and-found",
    title: "Lost & Found",
    description:
      "A community platform for reporting lost and found items, browsing listings, and managing personal reports.",
    category: "Community web application",
    technologies: ["Node.js", "Express.js", "MySQL"],
    year: 2026,
    githubUrl: "https://github.com/re-Akuji/lost-and-found",
    image: "/images/lost-and-found.jpg",
  },
];

export default function Projects() {
  return (
    <SectionLayout id="projects" number="01" label="PROJECTS" title="Projects">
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
