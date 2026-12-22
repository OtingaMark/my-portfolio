import "./Skills.css";
const skills = {
  Programming: "Python, Java, Kotlin, PHP, C#, C/C++, JavaScript, SQL",
  Frontend: "React, HTML, CSS, Tailwind CSS",
  Backend: "ASP.NET Core, Laravel, Livewire, Node.js, Ktor, REST APIs",
  Databases: "MySQL, PostgreSQL, MongoDB",
  Mobile: "Android, Kotlin Multiplatform, Compose Multiplatform",
  "AI and data":
    "CatBoost, Pandas, NumPy, scikit-learn, Data preparation, Model evaluation",
  Tools: "Git, GitHub, Docker, Postman",
  Systems: "Linux administration",
  "Quality assurance":
    "Exploratory testing, Bug identification, Test evidence, Bug reporting",
};
export default function Skills() {
  return (
    <section>
      <small>Coursework and projects</small>
      <h1>Skills</h1>
      <div className="grid">
        {Object.entries(skills).map(([name, list]) => (
          <article key={name}>
            <h2>{name}</h2>
            <div className="skills-list">
              {list.split(", ").map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
