import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { groups, projects as all } from "./projectData";
import ProjectPreview, { isFeatured } from "./ProjectPreview";
import "./Projects.css";

const featured = [
  ...all.filter((p) => p.repo === "CommentIQ"),
  ...all.filter((p) => p.repo !== "CommentIQ" && isFeatured(p)),
];
const catalogue = [
  { label: "Featured projects", projects: featured },
  ...groups.map(({ label }) => ({
    label: label === "Completed" ? "Other completed projects" : label,
    projects: all.filter((item) => item.status === label && !isFeatured(item)),
  })),
];
const filters = {
  All: () => true,
  Featured: isFeatured,
  "AI & Machine Learning": (p) =>
    p.category.startsWith("AI") || p.repo === "CommentIQ",
  "Backend Engineering": (p) =>
    ["Kifuko", "CommentIQ", "CommBank-Web", "ConnectU-Full", "skillx"].includes(
      p.repo,
    ),
  "Computer Graphics": (p) => p.category === "Computer Graphics",
  "Web Development": (p) => p.category === "Web" || p.repo === "CommentIQ",
  "Mobile Development": (p) => p.category === "Mobile",
  "Experiments & Coursework": (p) =>
    p.status === "Coursework and technical exercises" ||
    p.status === "Experiments and archived work",
};
const categories = Object.keys(filters);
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
export function Cards({ items = featured, heading: Heading = "h3" }) {
  return (
    <div
      className={"grid catalogue" + (isFeatured(items[0]) ? " featured" : "")}
    >
      {items.map(
        ({
          name,
          status,
          maturity,
          demo,
          category,
          stack,
          summary,
          path,
          repo,

          server,
          branch,
        }) => (
          <article key={repo} data-status={status}>
            <ProjectPreview repo={repo} name={name} />
            <div className="row">
              <small>{category}</small>
            </div>
            <Heading>
              <Link to={path}>{name}</Link>
            </Heading>
            {maturity ? (
              <strong className="project-status">
                {status} · {maturity}
              </strong>
            ) : ["Completed", "In development"].includes(status) ? (
              <strong className="project-status">{status}</strong>
            ) : (
              <small>
                {status.startsWith("Coursework")
                  ? "Coursework"
                  : "Experimental"}
              </small>
            )}
            <p>{summary}</p>
            <ul>
              {stack.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <Link
              className="case-link"
              to={path}
              aria-label={"Project details for " + name}
            >
              Project details →
            </Link>

            <div className="sources">
              {demo && <a href={demo}>Watch demo ↗</a>}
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
  const visible = catalogue
    .map(({ label, projects }) => ({
      label,
      items: projects.filter(
        (item) =>
          filters[category](item) && (!tech || item.stack.includes(tech)),
      ),
    }))
    .filter((group) => group.items.length);
  const count = visible.reduce((total, group) => total + group.items.length, 0);
  return (
    <section>
      <small>Portfolio</small>
      <h1>
        Work<span>.</span>
      </h1>
      <p className="lead">
        Explore the source, decisions and limits behind each project. Start with
        featured work or filter the archive by discipline and technology.
      </p>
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
          <Cards items={items} />
        </div>
      ))}
    </section>
  );
}
