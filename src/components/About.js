import { Link } from "react-router-dom";
export default function About() {
  return (
    <section>
      <small>About me</small>
      <h1>Learning by building.</h1>
      <p className="lead">
        I’m Mark, a software developer in Nairobi. I enjoy following a feature
        from the first interface sketch to the database query behind it, then
        testing what happens when someone uses it in an unexpected way.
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
      <article className="building">
        <small>Currently building</small>
        <h2>Kifuko</h2>
        <p>
          I’m building a C# and .NET savings app where each goal gets its own
          pocket. I’ve been working on how to handle duplicate names, empty
          input and transfers between pockets.
        </p>
        <div className="actions">
          <a href="https://github.com/OtingaMark/Kifuko">Explore the code ↗</a>
          <Link to="/collaborate">Build with me →</Link>
        </div>
      </article>
    </section>
  );
}
