import { Link } from "react-router-dom";
import { commentIQ } from "./projectData";
export default function About() {
  return (
    <section>
      <small>About me</small>
      <h1>Learning by building.</h1>
      <p className="lead">
        I’m Mark, a software developer in Nairobi. I enjoy following a feature
        from the first interface sketch to the database query behind it, then
        testing what happens when someone uses it in an unexpected way. At
        Strathmore I’ve moved between study groups in Laravel, mobile interfaces
        in Kotlin and a village rendered in OpenGL. I’d like to keep building
        useful products with people who ask good questions.
      </p>
      <div className="grid">
        <article>
          <small>Education</small>
          <h2>Strathmore University</h2>Bachelor of Science in Informatics and
          Computer Science
          <p>
            July 2024 – Present
            <br />
            Expected graduation in August 2028
          </p>
        </article>
        <article>
          <small>Interests</small>
          <h2>What draws me in</h2>
          <p>
            I like the parts of software engineering that users rarely see. How
            does a backend handle a failed transfer? Which mistakes does a
            machine learning model make most often?
          </p>
          <p>
            Those questions keep me exploring AI, data analysis, quality
            assurance, software testing and systems administration.
          </p>
          <Link to="/experience">Explore my training →</Link>
        </article>
      </div>
      <h2>What I’m learning and exploring now</h2>
      <p className="lead">
        I’m learning how to trace AI summaries back to their sources and how to
        handle failed transfers in financial software. I also use small
        developer tools and tests to reproduce bugs before I try to fix them.
      </p>
      <p>
        I work across Python, C# and .NET, PHP and Laravel, React, JavaScript,
        TypeScript, Kotlin and SQL. Mobile development and fintech keep giving
        me new reasons to explore those tools.
      </p>
      <Link to="/skills">See my technical skills →</Link>
      <h2>Recent work</h2>
      <div className="grid">
        <article className="building">
          <small>ForgeHacks submission completed · Prototype</small>
          <h3>CommentIQ</h3>
          <p>{commentIQ.summary}</p>
          <Link to={commentIQ.path}>Project details →</Link>
        </article>
        <article className="building">
          <small>Current focus · In development</small>
          <h3>Kifuko</h3>
          <p>
            I’m building a C# and .NET savings app where each goal gets its own
            pocket. I’ve been working on how to handle duplicate names, empty
            input and transfers between pockets.
          </p>
          <div className="actions">
            <Link to="/projects/kifuko">Kifuko case study →</Link>
            <a href="https://github.com/OtingaMark/Kifuko">
              Explore the code ↗
            </a>
            <Link to="/collaborate">Build with me →</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
