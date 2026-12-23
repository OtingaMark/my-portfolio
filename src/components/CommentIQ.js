import ProjectPreview from "./ProjectPreview";
import { Link } from "react-router-dom";
import diagram from "../assets/commentiq.svg";
import { commentIQ } from "./projectData";

export default function CommentIQ() {
  return (
    <section className="iq">
      <Link to="/projects">← All projects</Link>
      <h1>
        Comment<span>IQ</span>
      </h1>
      <small>In development · Started 22 December 2026</small>
      <p className="lead">{commentIQ.summary}</p>
      <figure className="iq-screen">
        <ProjectPreview repo="CommentIQ" name="CommentIQ" />
        <figcaption>
          React workspace running local English rules on synthetic comments. The
          dashboard shows a single batch.
        </figcaption>
      </figure>
      <div className="grid">
        <div>
          <h2>The problem</h2>
          <p>
            A useful question can disappear under hundreds of reactions. A harsh
            comment can also contain a specific suggestion. Reading only the
            loudest replies makes both easy to miss.
          </p>
          <h2>From comments to decisions</h2>
          <p>
            I’m building a workflow that groups related feedback into a
            briefing. Creators can trace a finding back to the original comments
            before deciding what deserves a reply or a new video.
          </p>
        </div>
        <img
          width="900"
          height="450"
          style={{ width: "100%", height: "auto", alignSelf: "center" }}
          src={diagram}
          alt="Workflow diagram. CommentIQ groups questions, requests and criticism for evidence review and follow-up."
        />
      </div>
      <h2>What works in the current build</h2>
      <ul className="steps">
        <li>
          <strong>Collect feedback.</strong> Paste comments or import public
          YouTube comments with a configured API key.
        </li>
        <li>
          <strong>Analyse a batch.</strong> Local English rules run by default.
          With a configured key, creators can explicitly choose Gemini AI. The
          tool classifies sentiment, flags spam and toxicity for human review,
          and separates useful criticism from abuse.
        </li>
        <li>
          <strong>Check the evidence.</strong> Audience summaries highlight
          repeated questions, requests and content opportunities. Each briefing
          links findings to supporting comments.
        </li>
        <li>
          <strong>Follow up.</strong> Creators can edit and copy suggested
          replies and record decisions for the current batch. The tool never
          publishes replies or deletes comments.
        </li>
      </ul>
      <div className="grid">
        <div>
          <h2>Technology and architecture</h2>
          <p>
            A React dashboard built with Vite calls a Python FastAPI service.
            Pydantic validates comment batches and response data. The backend
            handles YouTube Data API v3 imports and optional Gemini requests.
            There’s no persistent database. Reloading clears follow-up
            decisions.
          </p>
        </div>
        <div>
          <h2>Development progress</h2>
          <p>
            The December reliability sprint reported 96 passing backend tests
            and 20 passing frontend tests. I verified both counts on{" "}
            <a href="https://github.com/OtingaMark/CommentIQ/commit/faea59bdd43c6abd185288502197aae18696293f">
              the published revision
            </a>
            . The build supports controlled creator walkthroughs. Unrestricted
            public deployment still needs authentication, per-user quotas and
            safeguards for logs and access.
          </p>
        </div>
      </div>
      <h2>Keeping a finding tied to its source</h2>
      <p>
        I use stable comment IDs to reconcile Gemini results with the submitted
        batch. If an ID is missing or unexpected, the service can flag
        unresolved items and withhold unreliable insights. Creators can use
        synthetic comments and local rules for a controlled walkthrough without
        sending anything to Gemini.
      </p>
      <p>
        The Audience Promise Ledger is a session-based prototype. It records a
        creator’s follow-up decision and what they did. Marking a finding
        addressed says nothing about whether the audience’s problem was
        resolved.
      </p>
      <h2>Planned work</h2>
      <p className="lead">
        I’m exploring finer emotion labels, ways to track recurring complaints
        across batches and more specific content improvement recommendations.
        These are goals for future iterations.
      </p>
      <div className="actions">
        <a
          className="primary-button"
          href={"https://github.com/OtingaMark/" + commentIQ.repo}
        >
          View source on GitHub ↗
        </a>
        <Link to="/collaborate">Discuss this project →</Link>
      </div>
    </section>
  );
}
