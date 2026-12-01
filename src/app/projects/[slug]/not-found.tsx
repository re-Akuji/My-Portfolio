import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="project-detail-header">
      <p className="eyebrow">404 / PROJECT NOT FOUND</p>
      <h1>Project not found</h1>
      <p>This project is not available in the portfolio.</p>
      <Link className="action-link" href="/#projects">Back to projects</Link>
    </div>
  );
}
