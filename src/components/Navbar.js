import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "TafutaWorks", path: "/tafutaworks" },
  { name: "Experience", path: "/experience" },
  { name: "Collaborate", path: "/collaborate" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <nav
        className="navbar"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target.closest("a")) setMenuOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            e.currentTarget.querySelector("button").focus();
          }
        }}
      >
        <NavLink to="/" className="brand">
          MO<span>.</span>
        </NavLink>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
        <div
          id="navigation-links"
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink to="/collaborate" className="nav-cta">
            Let's talk <ArrowUpRight size={16} />
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
