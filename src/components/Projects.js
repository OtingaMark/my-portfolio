import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { groups } from "./projectData";
import "./Projects.css";

const all = groups.flatMap((group) => group.projects);
const categories = ["All", ...new Set(all.map((item) => item.category))];
const technologies = [...new Set(all.flatMap((item) => item.stack))].sort(
  (a, b) => a.localeCompare(b),
);
function Source({ repo, label = "GitHub", name }) {
  return (
    <a
      aria-label={label + " for " + name}
      href={"https://github.com/OtingaMark/" + repo}
    >
      {label}
      <ArrowUpRight size={16} />
    </a>
  );
}
export function Cards({
  items = groups[0].projects.slice(0, 3),
  status = "Completed",
  heading: Heading = "h3",
}) {
  return (
    <div className="grid catalogue">
      {items.map(
        ({
          name,
          category,
          stack,
          summary,
          detail,
          repo,
          icon: Icon,
          server,
          branch,
        }) => (
          <article key={repo} data-status={status}>
            <div className="row">
              <Icon size={28} />
              <small>{category}</small>
            </div>
            <Heading>{name}</Heading>
            {["Completed", "In development"].includes(status) && (
              <strong className="project-status">{status}</strong>
            )}
            <p>{summary}</p>
            <ul>
              {stack.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <details>
              <summary>Project details</summary>
              <p>{detail}</p>
            </details>
            <div className="sources">
              <Source
                name={name}
                repo={repo}
                label={server ? "GitHub client" : "GitHub"}
              />
              {server && (
                <Source name={name} repo={server} label="GitHub server" />
              )}
              {branch && (
                <Source
                  name={name}
                  repo={repo + "/tree/" + branch}
                  label={branch}
                />
              )}
            </div>
          </article>
        ),
      )}
    </div>
  );
}
export default function Projects() {
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("");
  const visible = groups
    .map(({ label, projects }) => ({
      label,
      items: projects.filter(
        (item) =>
          (category === "All" || item.category === category) &&
          (!tech || item.stack.includes(tech)),
      ),
    }))
    .filter((group) => group.items.length);
  const count = visible.reduce((total, group) => total + group.items.length, 0);
  return (
    <section>
      <small>Portfolio</small>
      <h1>Projects</h1>
      <div className="project-filters">
        <div className="actions" role="group" aria-label="Project category">
          {categories.map((type) => (
            <button
              key={type}
              aria-pressed={category === type}
              onClick={() => setCategory(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <label>
          Technology
          <select value={tech} onChange={(e) => setTech(e.target.value)}>
            <option value="">All technologies</option>
            {technologies.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {count
          ? count + (count === 1 ? " project shown" : " projects shown")
          : "No projects match these filters."}
      </p>
      {!visible.length && (
        <button
          onClick={() => {
            setCategory("All");
            setTech("");
          }}
        >
          Clear filters
        </button>
      )}
      {visible.map(({ label, items }) => (
        <div className="project-group" key={label}>
          <h2>{label}</h2>
          <Cards status={label} items={items} />
        </div>
      ))}
    </section>
  );
}
