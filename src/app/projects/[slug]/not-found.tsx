import Link from "next/link";
import Icon from "@/components/Icon";

export default function ProjectNotFound() {
  return (
    <div className="archive">
      <p className="project-meta">404</p>
      <h1>Project not found</h1>
      <Link className="text-link" href="/projects"><Icon name="back" /> Browse all projects</Link>
    </div>
  );
}
