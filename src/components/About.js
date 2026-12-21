import { Link } from "react-router-dom";
export default function About() {
  return (
    <section>
      <small>About me</small>
      <h1>Learning by building.</h1>
      <div className="grid">
        <article>
          <h2>Strathmore University</h2>Bachelor of Science in Informatics and
          Computer Science
          <p>
            July 2024 – Present
            <br />
            Expected graduation in August 2028
          </p>
        </article>
        <article>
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
    </section>
  );
}
