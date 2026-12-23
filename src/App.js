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
import Projects from "./components/Projects";
import CommentIQ from "./components/CommentIQ";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import TafutaWorks from "./components/TafutaWorks";
import Contact from "./components/Contact";
import "./App.css";
const pages = {
  "/": Home,
  "/about": About,
  "/projects": Projects,
  "/projects/commentiq": CommentIQ,
  "/skills": Skills,
  "/experience": Experience,
  "/tafutaworks": TafutaWorks,
  "/contact": Contact,
  "/collaborate": Collaborate,
};
function Content() {
  const { pathname } = useLocation();
  const main = useRef();
  useEffect(() => {
    document.title =
      main.current.querySelector("h1").textContent +
      " | Mark Otinga • Software Developer";
    main.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <main ref={main} tabIndex={-1} className="page-content" key={pathname}>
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
      <Navbar />
      <Content />
    </BrowserRouter>
  );
}
