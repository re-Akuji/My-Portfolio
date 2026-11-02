import SectionLayout from "./SectionLayout";

const skillGroups = [
  {
    id: "frontend",
    title: "FRONTEND",
    symbol: "</>",
    description: "Interfaces & user experiences",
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
    symbol: "{}",
    description: "APIs, logic & databases",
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
    title: "DEVELOPER TOOLS",
    symbol: ">_",
    description: "Development & workflow",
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

export default function Skills() {
  return (
    <SectionLayout id="skills" number="03" label="SKILLS" title="Stack">
      <p>The languages, frameworks, and tools behind my projects.</p>

      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.id}>
            <div className="skill-group-heading">
              <span className="skill-group-symbol" aria-hidden="true">
                {group.symbol}
              </span>
              <div>
                <h3 id={`${group.id}-title`}>{group.title}</h3>
                <p>{group.description}</p>
              </div>
            </div>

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
