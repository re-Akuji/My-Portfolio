import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionLayout from "@/components/SectionLayout";
import { getProject, projects } from "@/data/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const title = `${project.title} | akuji`;
  return {
    title,
    description: project.description,
    openGraph: { title, description: project.description, type: "website" },
    twitter: { card: "summary", title, description: project.description },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <header className="project-detail-header">
        <Link className="action-link" href="/#projects">
          <span aria-hidden="true">←&nbsp;</span> Back to projects
        </Link>
        <div className="project-meta">
          <span>{project.category}</span>
          <time dateTime={String(project.year)}>{project.year}</time>
        </div>
        <h1>{project.title}</h1>
        <a className="action-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          View on GitHub <span aria-hidden="true">&nbsp;↗</span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </header>

      <SectionLayout id="overview" number="01" label="OVERVIEW" title="The project">
        <p>{project.description}</p>
        <h3 className="project-detail-subheading">Tech stack</h3>
        <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </SectionLayout>

      {project.image && (
        <SectionLayout id="screenshots" number="02" label="SCREENSHOTS" title="A closer look">
          <figure className="project-detail-figure">
            <a href={project.image} target="_blank" rel="noopener noreferrer"
              aria-label={`Open full-size ${project.title} screenshot (new tab)`}>
              <Image src={project.image} alt={`Screenshot of ${project.title}`} fill
                sizes="(max-width: 768px) 100vw, (max-width: 1100px) 70vw, 65vw" />
            </a>
            <figcaption>{project.title} — open image to view full size.</figcaption>
          </figure>
        </SectionLayout>
      )}

      <SectionLayout id="features" number="03" label="FEATURES" title="Key features">
        <ul className="project-detail-list">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </SectionLayout>

      <SectionLayout id="implementation" number="04" label="IMPLEMENTATION" title="How it works">
        {project.implementation.map((detail) => <p key={detail}>{detail}</p>)}
      </SectionLayout>

      <SectionLayout id="challenges" number="05" label="CHALLENGES" title="Challenges & next steps">
        {project.challenges.length > 0 ? (
          project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)
        ) : (
          <p>Development challenge notes have not been documented yet.</p>
        )}
        <Link className="action-link" href="/#projects">Back to all projects</Link>
      </SectionLayout>
    </>
  );
}
