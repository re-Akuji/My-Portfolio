import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { Technologies } from "@/components/ProjectCard";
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

  const title = `${project.title} | Ruj Michael Garcia`;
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
    <article className="project-detail">
      <header className="detail-header">
        <Link className="text-link" href="/projects"><Icon name="back" /> All projects</Link>
        <div className="detail-intro">
          <div>
            <p className="project-meta">{project.category} / <time>{project.year}</time></p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <Technologies project={project} />
            <a className="button primary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="github" /> View on GitHub
            </a>
          </div>
          {project.image && (
            <a href={project.image} target="_blank" rel="noopener noreferrer" className="preview"
              aria-label={`Open full-size ${project.title} screenshot (new tab)`}>
              <Image src={project.image} alt={`Screenshot of ${project.title}`} fill
                loading="eager" sizes="(max-width: 900px) 92vw, (max-width: 1320px) 44vw, 560px" />
            </a>
          )}
        </div>
      </header>
      <SectionLayout id="features" title="Key features">
        <ul className="features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </SectionLayout>
      <SectionLayout id="implementation" title="How it works">
        {project.implementation.map((detail) => <p key={detail}>{detail}</p>)}
      </SectionLayout>
      {project.challenges.length > 0 && (
        <SectionLayout id="challenges" title="Deployment">
          {project.challenges.map((challenge) => <p key={challenge}>{challenge}</p>)}
        </SectionLayout>
      )}
    </article>
  );
}
