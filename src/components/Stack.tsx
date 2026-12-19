const groups = [
  {
    name: "Frontend",
    skills: [
      ["html5", "HTML"], ["css", "CSS"], ["javascript", "JavaScript"], ["typescript", "TypeScript"],
      ["react", "React"], ["nextdotjs", "Next.js"], ["vite", "Vite"],
    ],
  },
  {
    name: "Backend",
    skills: [
      ["nodedotjs", "Node.js"], ["express", "Express.js"], ["java", "Java"], ["laravel", "Laravel"], ["php", "PHP"],
    ],
  },
  {
    name: "Database",
    skills: [["mysql", "MySQL"], ["postgresql", "PostgreSQL"], ["supabase", "Supabase"], ["neon", "Neon"]],
  },
  {
    name: "Tools",
    skills: [
      ["git", "Git"], ["github", "GitHub"], ["vscode", "VS Code"], ["antigravity", "Antigravity"],
      ["cursor", "Cursor"], ["laragon", "Laragon"], ["eslint", "ESLint"], ["prettier", "Prettier"],
    ],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="content-section" aria-labelledby="stack-title">
      <h2 id="stack-title">Tech stack</h2>
      <div className="skill-list">
        {groups.map(({ name, skills }) => (
          <div key={name}>
            <h3>{name}</h3>
            <ul aria-label={name}>
              {skills.map(([id, label]) => (
                <li key={id}>
                  <svg className="mark" aria-hidden="true"><use href={`/marks.svg#${id}`} /></svg>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
