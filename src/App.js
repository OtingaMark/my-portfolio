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
export const pages = {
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
    "Current work on Kifuko and TafutaWorks, with recent public GitHub activity.",
  ...Object.fromEntries(projects.map((p) => [p.path, p.summary])),
  "/": "Mark Otinga, software developer and Informatics and Computer Science student at Strathmore University. Explore software, AI and quality assurance projects.",
  "/about":
    "Learn about Mark Otinga’s education, interests and the CommentIQ submission and current work on Kifuko.",
  "/projects":
    "Browse Mark Otinga’s web, mobile and AI projects by category and technology, with code and design previews.",
  "/projects/commentiq":
    "CommentIQ is a creator feedback prototype submitted to ForgeHacks in the Open Innovation track. Watch the demo and explore its architecture.",
  "/skills":
    "Explore Mark Otinga’s technical skills across software engineering, machine learning, testing and systems administration.",
  "/experience":
    "Review Mark Otinga’s Walmart Global Tech and startup simulations on Forage, coursework and Shipaton project.",
  "/tafutaworks":
    "Discover TafutaWorks, an independent media initiative covering emerging technology, startups and opportunities for students and builders.",
  "/collaborate":
    "Propose a project, hackathon team, open-source contribution or startup discussion with Mark Otinga.",
  "/contact": "Contact Mark Otinga by email, GitHub or LinkedIn.",
};

export const site = "https://markotinga.netlify.app";
const titles = {
  ...Object.fromEntries(projects.map((p) => [p.path, p.name])),
  "/about": "About",
  "/building": "Currently Building",
  "/projects": "Work and project archive",
  "/skills": "Technical skills",
  "/experience": "Credentials and professional development",
  "/tafutaworks": "TafutaWorks",
  "/collaborate": "Collaborate",
  "/contact": "Contact",
};
export function metadata(path) {
  const title =
    (path === "/" ? "" : (titles[path] || "Page unavailable") + " | ") +
    "Mark Otinga • Software Developer";
  return {
    title,
    description: descriptions[path] || descriptions["/"],
    url: site + path + (path === "/" ? "" : "/"),
  };
}
function Content() {
  const { pathname } = useLocation();
  const main = useRef();
  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const { title, description, url } = metadata(path);
    document.title = title;
    document
      .querySelector('meta[property="og:type"]')
      ?.setAttribute(
        "content",
        path.startsWith("/projects/") ? "article" : "website",
      );
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    for (const [key, value] of Object.entries({ title, description, url })) {
      document
        .querySelectorAll(
          'meta[name="' +
            key +
            '"],meta[property="og:' +
            key +
            '"],meta[name="twitter:' +
            key +
            '"]',
        )
        .forEach((el) => (el.content = value));
    }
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
export function Layout() {
  return (
    <>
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
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
