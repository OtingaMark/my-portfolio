import Building from "./components/Building";
import Collaborate from "./components/Collaborate";
import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import CaseStudy from "./components/CaseStudy";
import { projects } from "./components/projectData";
import Projects from "./components/Projects";
import CommentIQ from "./components/CommentIQ";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import TafutaWorks from "./components/TafutaWorks";
import Contact from "./components/Contact";
import "./App.css";
const pages = {
  ...Object.fromEntries(
    projects.map((project) => [
      project.path,
      () => <CaseStudy project={project} />,
    ]),
  ),
  "/": Home,
  "/about": About,
  "/building": Building,
  "/projects": Projects,
  "/projects/commentiq": CommentIQ,
  "/skills": Skills,
  "/experience": Experience,
  "/tafutaworks": TafutaWorks,
  "/contact": Contact,
  "/collaborate": Collaborate,
};
const descriptions = {
  "/building":
    "Work in progress on CommentIQ, Kifuko and TafutaWorks, with recent public GitHub activity.",
  ...Object.fromEntries(projects.map((p) => [p.path, p.summary])),
  "/": "Mark Otinga, software developer and Informatics and Computer Science student at Strathmore University. Explore software, AI and quality assurance projects.",
  "/about":
    "Learn about Mark Otinga’s education, interests and current work on CommentIQ and Kifuko.",
  "/projects":
    "Browse Mark Otinga’s web, mobile and AI projects by category and technology, with code and design previews.",
  "/projects/commentiq":
    "Explore CommentIQ, an in-development React and FastAPI tool for evidence-backed creator briefings from YouTube comments.",
  "/skills":
    "Explore Mark Otinga’s technical skills across software engineering, machine learning, testing and systems administration.",
  "/experience":
    "Review Mark Otinga’s Forage certificate, job simulations, coursework and Shipaton project.",
  "/tafutaworks":
    "Discover TafutaWorks, an independent media initiative covering emerging technology, startups and opportunities for students and builders.",
  "/collaborate":
    "Propose a project, hackathon team, open-source contribution or startup discussion with Mark Otinga.",
  "/contact": "Contact Mark Otinga by email, GitHub or LinkedIn.",
};
function Content() {
  const { pathname } = useLocation();
  const main = useRef();
  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const page =
      path === "/" ? "" : main.current.querySelector("h1").textContent + " | ";
    document.title = page + "Mark Otinga • Software Developer";
    const description = document.querySelector('meta[name="description"]');
    if (description)
      description.content = descriptions[path] || descriptions["/"];
    main.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <main
      id="content"
      ref={main}
      tabIndex={-1}
      className="page-content"
      key={pathname}
    >
      <Routes>
        {Object.entries(pages).map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route
          path="*"
          element={
            <section>
              <small>404</small>
              <h1>Page unavailable</h1>
              <Link to="/">Back to home</Link>
            </section>
          }
        />
      </Routes>
    </main>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Navbar />
      <Content />
      <footer className="row">
        <span>Mark Otinga / Nairobi</span>
        <Link to="/skills">Skills</Link>
        <Link to="/experience">Credentials</Link>
      </footer>
    </BrowserRouter>
  );
}
