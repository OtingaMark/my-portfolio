import { Link } from "react-router-dom";
import { email } from "./Contact";
const profile = {
  "Mission and vision":
    "We want students anywhere to see how new technology works and find a way to start building. That means looking at emerging research, explaining the ideas behind it and asking what someone could try next.",
  "Projects and products":
    "We look for hackathons worth entering, projects being built by participants, early-stage startups, AI tools and emerging technologies. For each product, we look at the problem it tackles, who might use it and what other builders can learn from it.",
  "Capabilities and initiatives":
    "Our focus includes hackathon discovery, technology commentary, startup coverage and finding verified jobs and internships. Community submissions help shape the projects and questions we explore.",
};
export default function TafutaWorks() {
  return (
    <section className="tafuta">
      <small>Independent media / TW</small>
      <header className="tw-mast">
        <h1>
          Tafuta<span>Works</span>
        </h1>
        <strong className="tagline">Discover. Explore. Build.</strong>
      </header>
      <p className="lead">
        TafutaWorks is an independent media initiative helping students and
        technology enthusiasts around the world discover new technology,
        innovation and opportunities.
      </p>
      <a href="https://www.youtube.com/@TafutaWorks">
        Watch TafutaWorks on YouTube ↗
      </a>
      <div className="coverage">
        {Object.entries(profile).map(([name, text], index) => (
          <div key={name}>
            <h2>
              <small aria-hidden="true">0{index + 1} / </small>
              {name}
            </h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <h2>Interested in taking part?</h2>
      <p>
        Have an interesting startup, project, technology or opportunity worth
        discovering? Get in touch and become part of the TafutaWorks journey.
        Include a source link, who it could help and any deadline.
      </p>
      <div className="actions">
        <a
          className="primary-button"
          href={"mailto:" + email + "?subject=TafutaWorks%20submission"}
        >
          Email a submission ↗
        </a>
        <Link to="/collaborate?topic=TafutaWorks">Propose a partnership</Link>
        <Link to="/contact">Contact Mark →</Link>
      </div>
    </section>
  );
}
