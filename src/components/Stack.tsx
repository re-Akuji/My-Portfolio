import SectionLayout from "./SectionLayout";

const skillGroups = [
  {
    id: "frontend",
    title: "FRONTEND",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vite",
      "ESLint",
      "Prettier",
    ],
  },
  {
    id: "backend",
    title: "BACKEND",
    skills: [
      "Node.js",
      "Express.js",
      "Java",
      "Laravel",
      "PHP",
      "MySQL",
      "Supabase",
    ],
  },
  {
    id: "developer-tools",
    title: "TOOLS & WORKFLOW",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Antigravity IDE",
      "Cursor",
      "Laragon",
    ],
  },
];

export default function Stack() {
  return (
    <SectionLayout id="stack" label="Technologies" title="Stack">
      <p>The languages, frameworks, and tools behind my projects.</p>

      <div className="stack-list">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.id}>
            <h3 id={`${group.id}-title`}>{group.title}</h3>

            <ul className="skill-items" aria-labelledby={`${group.id}-title`}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
