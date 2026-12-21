import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import profileImage from "../assets/profile.jpg";
import { Cards } from "./Projects";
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
export default function Home() {
  const [index, set] = useState(0);
  useEffect(() => {
    if (
      !window.matchMedia ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = setInterval(() => set((n) => n + 1), 3500);
    const stop = setTimeout(() => clearInterval(timer), 10600);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, []);
  return (
    <>
      <section className="hero">
        <div>
          <small>
            Software Developer | AI &amp; Data Projects | Quality Assurance
          </small>
          <h1>
            Mark Otinga<span>.</span>
          </h1>
          <h2 key={index}>
            I{" "}
            {
              [
                "build practical software",
                "explore patterns in data",
                "test how apps behave",
              ][index % 3]
            }
            .
          </h2>
          <p>
            I’m an Informatics and Computer Science student at Strathmore
            University. I like exploring new technology through everyday
            problems, from saving for a goal to finding a study partner.
          </p>
          <div className="actions">
            <Link className="primary-button" to="/projects">
              View My Projects <ArrowRight size={18} />
            </Link>
            <Link className="secondary" to="/collaborate">
              Work With Me
            </Link>
          </div>
          <Socials />
        </div>
        <div className="portrait">
          <img src={profileImage} alt="Mark Otinga" />
        </div>
      </section>
      <section>
        <div className="row">
          <h2>Selected projects</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <Cards />
      </section>
    </>
  );
}
