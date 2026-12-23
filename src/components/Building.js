import { Link } from "react-router-dom";
import Activity from "./Activity";
import { projects } from "./projectData";

const updates = {
  CommentIQ:
    "I linked briefing findings to the comments behind them and added a session ledger for follow-up decisions.",
  Kifuko:
    "I added checks for insufficient funds and destination capacity before money moves between named pockets.",
};
export function WorkList() {
  return (
    <div className="work-list">
      {projects
        .filter((p) => p.status === "In development")
        .map((p) => (
          <div key={p.repo}>
            <div>
              <small>{p.status}</small>
              <h3>
                <Link to={p.path}>{p.name} ↗</Link>
              </h3>
            </div>
            <p>
              {p.summary} {updates[p.repo]}
              <span>{p.stack.join(" · ")}</span>
            </p>
            <a
              href={"https://github.com/OtingaMark/" + p.repo}
              aria-label={"GitHub ↗ for " + p.name}
            >
              GitHub ↗
            </a>
          </div>
        ))}
      <div>
        <div>
          <small>Independent initiative</small>
          <h3>
            <Link to="/tafutaworks">TafutaWorks ↗</Link>
          </h3>
        </div>
        <p>
          I’m gathering leads on hackathons, startups and engineering tools for
          students and other builders.
          <span>Technology media · Community submissions</span>
        </p>
        <a href="https://www.youtube.com/@TafutaWorks">YouTube ↗</a>
      </div>
    </div>
  );
}
export default function Building() {
  return (
    <section>
      <small>Development journal</small>
      <h1>Currently Building</h1>
      <h2>Active projects and initiatives</h2>
      <WorkList />
      <Activity />
    </section>
  );
}
