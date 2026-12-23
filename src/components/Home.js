import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import profileImage from "../assets/profile.jpg";
import { Cards } from "./Projects";
import { WorkList } from "./Building";
import "./Home.css";
export function Socials() {
  return (
    <div className="actions">
      <a href="https://github.com/OtingaMark">
        GitHub <ArrowUpRight size={16} />
      </a>
      <a href="https://www.linkedin.com/in/mark-otinga-a47590303/">
        LinkedIn <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
const interests = {
  Software:
    "I build practical tools, from savings pockets in Kifuko to student profiles in ConnectU.",
  "AI & data":
    "I use Python and CatBoost to explore where HealthAware’s diabetes classification model makes mistakes.",
  "Quality assurance":
    "I explore how apps behave, reproduce bugs and document what went wrong with screenshots and screencasts.",
};

export default function Home() {
  const [focus, setFocus] = useState("Software");
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (
      paused ||
      !window.matchMedia ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timers = ["AI & data", "Quality assurance", "Software"].map(
      (name, i) => setTimeout(() => setFocus(name), (i + 1) * 6500),
    );
    return () => timers.forEach(clearTimeout);
  }, [paused]);
  return (
    <>
      <section className="hero">
        <div>
          <small className="role">Software developer · Nairobi, Kenya</small>
          <h1>
            Mark Otinga<span>.</span>
          </h1>
          <p>
            I build backend systems and full-stack applications, and I’m
            exploring where AI helps people make better decisions. I study
            Informatics and Computer Science at{" "}
            <strong>Strathmore University</strong>.
          </p>
          <Link className="currently" to="/projects/commentiq">
            Now building / CommentIQ →
          </Link>
          <div className="actions">
            <Link className="primary-button" to="/projects">
              View My Projects <ArrowRight size={18} />
            </Link>
            <a className="secondary" download href="/Mark-Otinga-CV.pdf">
              Download CV <Download size={18} />
            </a>
            <Link to="/collaborate">Work With Me</Link>
          </div>
          <Socials />
        </div>
        <div className="portrait">
          <img src={profileImage} fetchPriority="high" alt="Mark Otinga" />
          <span className="portrait-label">Mark Otinga / Nairobi</span>
        </div>
      </section>
      <section className="selection">
        <div className="row">
          <h2>Selected projects</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <Cards />
      </section>
      <section>
        <div className="row">
          <h2>Currently Building</h2>
          <Link to="/building">Development journal →</Link>
        </div>
        <WorkList />
      </section>
      <section className="notes">
        <div>
          <small>Engineering interests</small>
          <h2>What I investigate</h2>{" "}
          <div
            className="interests"
            role="group"
            aria-label="Explore my interests"
            onFocus={() => setPaused(true)}
            onPointerEnter={() => setPaused(true)}
          >
            {Object.keys(interests).map((name) => (
              <button
                key={name}
                aria-pressed={focus === name}
                onClick={() => {
                  setPaused(true);
                  setFocus(name);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="interest-copy" aria-live={paused ? "polite" : "off"}>
            <span key={focus}>{interests[focus]}</span>
          </p>
          <Link to="/skills">Explore my tools →</Link>
        </div>
        <div>
          <small>Collaboration</small>
          <h2>Working on something?</h2>
          <p>
            Tell me about a problem, a repository or a hackathon. I’d like to
            hear what you’ve tried and where another developer could help.
          </p>
          <Link to="/collaborate">Start a conversation →</Link>
        </div>
      </section>
    </>
  );
}
