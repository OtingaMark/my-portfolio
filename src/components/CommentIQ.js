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
      <header className="submission">
        <strong>ForgeHacks submission completed</strong>
        <span>December 2026 · Open Innovation</span>
        <small>Product maturity / {commentIQ.maturity}</small>
      </header>
      <h2>
        Understand your audience. Improve what you create. Discover what to
        create next.
      </h2>
      <p className="lead">{commentIQ.summary}</p>
      <div className="actions">
        <a className="primary-button" href={commentIQ.demo}>
          Watch the ForgeHacks demo ↗
        </a>
        <a href="https://github.com/OtingaMark/CommentIQ">Repository ↗</a>
      </div>
      <p>
        The recorded walkthrough uses synthetic comments with Gemini disabled.
        There is no publicly hosted application.
      </p>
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
            I built a workflow that groups related feedback into a briefing.
            Creators can trace a finding back to the original comments before
            deciding what deserves a reply or a new video.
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
          <strong>Check the evidence.</strong> The briefing groups appreciation,
          improvements, community care and audience questions. Summaries
          highlight repeated questions, requests and content opportunities. Each
          briefing links findings to supporting comments.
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
            Pydantic validates comment batches and response data. The interface
            uses JavaScript, CSS and Lucide React. The backend handles YouTube
            Data API v3 imports and optional Gemini requests. There’s no
            persistent database. Reloading clears follow-up decisions.
          </p>
        </div>
        <div>
          <h2>Development report</h2>
          <p>
            The{" "}
            <a href="https://github.com/OtingaMark/CommentIQ/blob/ae4ea3f31900b88d5a6949ea060d6b39e3acab20/DEVELOPMENT_LOG.md">
              23 December readiness report
            </a>{" "}
            recorded <strong>154 automated test passes</strong>. These are the
            project team’s recorded results for that build.
          </p>
          <ul className="steps">
            <li>99 backend tests (pytest)</li>
            <li>23 frontend tests</li>
            <li>32 Playwright browser tests</li>
          </ul>
          <p>
            The report also recorded a successful production build, HTTP 200 for
            the local frontend and API health check, and passing CORS checks.
          </p>
        </div>
      </div>
      <h2>Where viewers disagree</h2>
      <p>
        If some people find the audio too quiet while others find it too loud, a
        single sentiment score hides both issues. CommentIQ preserves each view
        with its own supporting comments. Unresolved classifications stay
        visible instead of being forced into a category.
      </p>
      <h2>Classification integrity and privacy</h2>
      <p>
        I use stable comment IDs to reconcile Gemini results with the submitted
        batch. If an ID is missing or unexpected, the service can flag
        unresolved items and withhold unreliable insights. Creators can use
        synthetic comments and local rules for a controlled walkthrough without
        sending anything to Gemini.
      </p>
      <p>
        Input validation, request limits and bounded YouTube pagination
        constrain imports. The server keeps keys private and requires an
        explicit choice for each Gemini analysis.
      </p>
      <p>
        The Audience Promise Ledger is a session-based prototype. It records a
        creator’s follow-up decision and what they did. Marking a finding
        addressed says nothing about whether the audience’s problem was
        resolved.
      </p>
      <h2>Prototype limits</h2>
      <p>
        The current build supports controlled walkthroughs with English
        comments. Topic discovery uses conservative rules. Live YouTube imports
        and Google Gemini API processing both need further verification. Public
        access would also need authentication, per-user quotas and protected
        logs.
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
