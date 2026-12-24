import certificate from "../assets/forage.jpg";
import walmart from "../assets/walmart-forage.jpg";
const certificates = [
  {
    issuer: "Walmart Global Tech · Forage",
    title: "Advanced Software Engineering Job Simulation",
    label: "Walmart",
    preview: walmart,
    pdf: "/Walmart-Advanced-Software-Engineering.pdf",
    summary:
      "I completed practical tasks in advanced data structures, software architecture, relational database design and data munging.",
  },
  {
    issuer: "Forage",
    title: "Working as a Software Engineer at a Start Up Job Simulation",
    label: "Forage",
    preview: certificate,
    pdf: "/Forage-Startup-Simulation.pdf",
    summary:
      "I updated the frontend in response to feedback, changed the backend to support new features and analysed the latest feature releases.",
  },
];
const entries = [
  [
    "December 21, 2026",
    "Commonwealth Bank · Forage",
    "Software Engineering Job Simulation",
    "I modified a .NET backend, updated a React/Redux frontend and its client requests, covered changes with tests and opened a pull request.",
  ],
  [
    "December 19, 2026",
    "Mastercard · Forage",
    "Cybersecurity Job Simulation",
    "I designed a simulated phishing email and interpreted the results of the exercise.",
  ],
  [
    "Practical learning",
    "Test IO Academy",
    "Exploratory testing",
    "I studied functional, visual and usability bugs, payment testing and how to attach screenshots and screencasts to bug reports.",
  ],
  [
    "Coursework",
    "Strathmore University",
    "Server Administration",
    "My coursework includes Linux administration.",
  ],
];
export default function Experience() {
  return (
    <section>
      <small>Simulations and learning</small>
      <h1>Credentials</h1>
      <p className="lead">
        I’m studying for a BSc in Informatics and Computer Science at Strathmore
        University. I started in July 2024 and expect to graduate in August
        2028.
      </p>
      <h2>Certifications &amp; Professional Development</h2>
      {certificates.map(({ issuer, title, label, preview, pdf, summary }) => (
        <article className="credential" key={pdf}>
          <a
            href={pdf}
            aria-label={"Open " + title + " PDF"}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={preview}
              loading="lazy"
              width="1053"
              height="745"
              alt={label + " certificate of completion for Mark Otinga"}
            />
          </a>
          <div>
            <small>
              {issuer} · <time dateTime="2026-12-23">23 December 2026</time>
            </small>
            <h3>{title}</h3>
            <p>{summary}</p>
            <div className="actions">
              <a
                className="primary-button"
                href={pdf}
                target="_blank"
                rel="noreferrer"
              >
                View {label} certificate (PDF) ↗
              </a>
              <a download href={pdf} aria-label={"Download " + title}>
                Download ↓
              </a>
            </div>
          </div>
        </article>
      ))}
      <h2>Simulations and coursework</h2>
      <div className="timeline">
        {entries.map(([date, name, title, text]) => (
          <article key={name}>
            <small>{date}</small>
            <h3>{name}</h3>
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <h2>Achievements</h2>
      <div className="grid">
        <article>
          <small>Shipaton · September 2026</small>
          <h3>SkillX</h3>
          <p>
            Developed a skill-sharing app and worked on separating shared Kotlin
            code from the Ktor backend.
          </p>
          <a href="https://github.com/OtingaMark/skillx/tree/development2">
            Explore the architecture ↗
          </a>
        </article>
      </div>
    </section>
  );
}
