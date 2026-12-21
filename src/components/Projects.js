import { useState } from "react";
import {
  Activity,
  Wallet,
  Users,
  Repeat,
  Code,
  ArrowUpRight,
} from "lucide-react";

const work = [
  [
    "HealthAware",
    "AI & data",
    "Python · CatBoost · Machine learning",
    "A diabetes classification study using 11 non-invasive features from 6,001 NHANES participants.",
    "I compared recall and F1 scores by class and used confusion matrices to see which groups the model mixed up. Educational screening prototype only. It cannot diagnose diabetes.",
    "SemProject_MLEngine",
    Activity,
    true,
  ],
  [
    "Kifuko",
    "Backend",
    "C# · .NET",
    "A savings app that keeps money for different goals in named pockets.",
    "The pocket manager creates, lists and retrieves pockets by name. It checks transfer requests and returns a result for each operation.",
    "Kifuko",
    Wallet,
  ],
  [
    "ConnectU",
    "Web",
    "PHP · Laravel · MySQL · Tailwind CSS",
    "A peer-learning platform for students looking for study partners.",
    "The project includes student profiles. The goal is to connect classmates by course units, year of study, availability and shared interests.",
    "ConnectU",
    Users,
  ],
  [
    "SkillX",
    "Mobile",
    "Kotlin · Android · Ktor",
    "A Shipaton project exploring how people could earn points by teaching and spend them on lessons.",
    "Architecture work includes an Android app, a shared module for Kotlin Multiplatform and a Ktor server.",
    "skillx",
    Repeat,
  ],
  [
    "Personal portfolio",
    "Web",
    "React · JavaScript · CSS",
    "A place to explore my software projects and propose a collaboration.",
    "Reusable project cards, category filters and a local email draft keep the site useful without a database.",
    "my-portfolio",
    Code,
    true,
  ],
];
export function Cards({ items = work.slice(0, 3) }) {
  return (
    <div className="grid">
      {items.map(([name, type, stack, summary, detail, repo, Icon]) => (
        <article key={name}>
          <div className="row">
            <Icon size={30} />
            <small>{type}</small>
          </div>
          <h2>{name}</h2>
          <span>{stack}</span>
          <p>{summary}</p>
          <details>
            <summary>Project details</summary>
            <p>{detail}</p>
          </details>
          <a href={"https://github.com/OtingaMark/" + repo}>
            GitHub <ArrowUpRight size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}
export default function Projects() {
  const [filter, set] = useState("All");
  return (
    <section>
      <small>Portfolio</small>
      <h1>Projects</h1>
      <div className="actions">
        {["All", ...new Set(work.map((item) => item[1]))].map((type) => (
          <button
            key={type}
            aria-pressed={filter === type}
            onClick={() => set(type)}
          >
            {type}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {["Completed work", "In development"].map((title, i) => {
          const items = work.filter(
            (item) =>
              (filter === "All" || item[1] === filter) &&
              Boolean(item[7]) === (i === 0),
          );
          return items.length ? (
            <div key={title}>
              <h2>{title}</h2>
              <Cards items={items} />
            </div>
          ) : null;
        })}
      </div>
    </section>
  );
}
