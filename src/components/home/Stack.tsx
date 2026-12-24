import { skillGroups } from "@/data/stack";

export default function Stack() {
  return (
    <section id="stack" className="content-section" aria-labelledby="stack-title">
      <h2 id="stack-title">Tech stack</h2>
      <div className="skill-list">
        {skillGroups.map(({ name, skills }) => (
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
