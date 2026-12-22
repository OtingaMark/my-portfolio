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
      <h1>Experience</h1>
      <div className="timeline">
        {entries.map(([date, name, title, text]) => (
          <article key={name}>
            <small>{date}</small>
            <h2>{name}</h2>
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <h2>Certifications and achievements</h2>
      <div className="grid">
        <article>
          <small>Certification</small>
          <h3>ICDL certified</h3>
          <a href="/Mark-Otinga-CV.pdf" download>
            Download CV ↓
          </a>
        </article>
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
