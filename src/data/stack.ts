// Each pair links a symbol ID in public/marks.svg to its displayed name.
export const skillGroups = [
  {
    name: "Frontend",
    skills: [
      ["html5", "HTML"],
      ["css", "CSS"],
      ["javascript", "JavaScript"],
      ["typescript", "TypeScript"],
      ["react", "React"],
      ["nextdotjs", "Next.js"],
      ["vite", "Vite"],
    ],
  },
  {
    name: "Backend",
    skills: [
      ["nodedotjs", "Node.js"],
      ["express", "Express.js"],
      ["java", "Java"],
      ["laravel", "Laravel"],
      ["php", "PHP"],
    ],
  },
  {
    name: "Database",
    skills: [
      ["mysql", "MySQL"],
      ["postgresql", "PostgreSQL"],
      ["supabase", "Supabase"],
      ["neon", "Neon"],
    ],
  },
  {
    name: "Tools and Platforms",
    skills: [
      ["git", "Git"],
      ["github", "GitHub"],
      ["vscode", "VS Code"],
      ["antigravity", "Antigravity"],
      ["cursor", "Cursor"],
      ["laragon", "Laragon"],
      ["eslint", "ESLint"],
      ["prettier", "Prettier"],
      ["wordpress", "WordPress"],
    ],
  },
] as const;
