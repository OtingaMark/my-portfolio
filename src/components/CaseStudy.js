import KifukoProgress from "./KifukoProgress";
import Cinematic from "./Cinematic";
import ModelResults from "./ModelResults";
import { Link } from "react-router-dom";
import ProjectPreview, { isFeatured } from "./ProjectPreview";
import { projects } from "./projectData";
import { notes } from "./projectNotes";

export default function CaseStudy({ project }) {
  const {
    name,
    repo,
    status,
    category,
    stack,
    summary,
    detail,
    branch,
    server,
  } = project;
  const { goal, decision, limit } = notes[repo] || {};
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <section className="case">
      <Link to="/projects">← Project index</Link>
      <header>
        <small>
          {category} / {status}
        </small>
        <h1>{name}</h1>
        <p className="lead">{summary}</p>
      </header>
      {repo === "ChickenVillage-3D" && <Cinematic />}
      <div className="case-body">
        <aside>
          {repo !== "ChickenVillage-3D" && isFeatured(project) && (
            <ProjectPreview name={name} repo={repo} />
          )}
          <small>Technology</small>
          <p>{stack.join(" · ")}</p>
          <div className="actions">
            <a href={"https://github.com/OtingaMark/" + repo}>
              GitHub {server ? "client" : ""} ↗
            </a>
            {branch && (
              <a
                href={
                  "https://github.com/OtingaMark/" + repo + "/tree/" + branch
                }
              >
                {branch} ↗
              </a>
            )}
            {server && (
              <a href={"https://github.com/OtingaMark/" + server}>
                GitHub server ↗
              </a>
            )}
            {repo === "my-portfolio" && (
              <a href="https://markotinga.netlify.app/">Live portfolio ↗</a>
            )}
          </div>
        </aside>
        <div>
          <h2>Why I worked on it</h2>
          <p>{goal || summary}</p>
          <h2>Implementation</h2>
          <p>{detail}</p>
          {repo === "SemProject_MLEngine" && <ModelResults />}
          {decision && (
            <>
              <h2>Engineering trade-off</h2>
              <p>{decision}</p>
            </>
          )}
          {limit && (
            <>
              <h2>Current scope</h2>
              <p>{limit}</p>
            </>
          )}
          {repo === "Kifuko" && <KifukoProgress />}
        </div>
      </div>
      <div className="row case-next">
        <Link to="/collaborate">Discuss this work →</Link>
        <Link to={next.path}>Next / {next.name} →</Link>
      </div>
    </section>
  );
}
