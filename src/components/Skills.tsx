import SectionLayout from "./SectionLayout";

const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "ESLint",
      "Prettier",
    ],
  },
  {
    id: "backend",
    title: "Backend",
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
    title: "Developer tools",
    skills: ["Git", "GitHub", "VS Code", "Antigravity IDE", "Cursor"],
  },
];

export default function Skills() {
  return (
    <SectionLayout
      id="skills"
      number="01"
      label="SKILLS"
      title="Tech Stack"
    >
      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.id}>
            <h3>{group.title}</h3>

            <ul className="skill-items">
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
