import { useState, useEffect } from "react";
import { INSTITUTE, NAV_LINKS } from "../config/institute";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={() => handleNav("#home")}>
          <span className="navbar__logo-icon">{INSTITUTE.logo}</span>
          <div>
            <span className="navbar__logo-name">{INSTITUTE.name}</span>
            <span className="navbar__logo-tag">{INSTITUTE.tagline}</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                className={`navbar__link ${activeSection === link.href.replace("#", "") ? "navbar__link--active" : ""}`}
                onClick={() => handleNav(link.href)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(INSTITUTE.whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary navbar__cta"
        >
          Book Free Demo
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${menuOpen ? "navbar__mobile--open" : ""}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button className="navbar__mobile-link" onClick={() => handleNav(link.href)}>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <a
          href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(INSTITUTE.whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
          style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}
        >
          Book Free Demo
        </a>
      </div>
    </nav>
  );
}
