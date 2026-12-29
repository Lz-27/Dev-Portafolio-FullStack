/**
 * Navbar — header fijo, navegación activa, tema y drawer móvil.
 */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Moon, Sun, Waves, X } from "lucide-react";
import Brand from "../ui/Brand";
import { useScrolled } from "../../hooks/useScrolled";
import { useBodyLock } from "../../hooks/useBodyLock";
import { useTheme } from "../../contexts/ThemeContext";
import { NAV_LINKS, PERSONAL, SOCIAL } from "../../data/content";
import "./Navbar.css";

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function ThemeIcon({ theme }) {
  if (theme === "light") return <Sun size={17} aria-hidden="true" />;
  if (theme === "navy") return <Waves size={17} aria-hidden="true" />;
  return <Moon size={17} aria-hidden="true" />;
}

function themeLabel(theme) {
  if (theme === "dark") return "oscuro";
  if (theme === "light") return "claro";
  return "navy";
}

export default function Navbar() {
  const { scrolled } = useScrolled(16);
  const { theme, cycleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const location = useLocation();

  useBodyLock(mobileOpen);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    lastFocusedRef.current = document.activeElement;
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusables = [
        ...drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ),
      ].filter((element) => element.getClientRects().length > 0);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      lastFocusedRef.current?.focus?.();
    };
  }, [mobileOpen]);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`navbar${scrolled ? " is-scrolled" : ""}`} role="banner">
        <div className="container navbar__inner">
          <Brand onClick={(event) => handleNavClick(event, "#home")} />

          <nav className="navbar__nav" aria-label="Navegación principal">
            <ul className="navbar__links" role="list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`navbar__link${isActive ? " is-active" : ""}`}
                      onClick={(event) => handleNavClick(event, link.href)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              id="theme-toggle"
              className="navbar__theme"
              onClick={cycleTheme}
              aria-label={`Cambiar tema. Tema actual: ${themeLabel(theme)}`}
              title={`Tema: ${themeLabel(theme)}`}
            >
              <ThemeIcon theme={theme} />
            </button>

            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__social"
              aria-label="GitHub"
            >
              <GithubIcon size={19} />
            </a>

            <a
              href="#contact"
              className="btn btn-primary btn-sm navbar__cta"
              onClick={(event) => handleNavClick(event, "#contact")}
            >
              Hablemos
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              className={`navbar__burger${mobileOpen ? " is-open" : ""}`}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`navbar__overlay${mobileOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <aside
        id="mobile-menu"
        ref={drawerRef}
        className={`navbar__drawer${mobileOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal={mobileOpen ? "true" : undefined}
        aria-label="Menú móvil"
        aria-hidden={!mobileOpen}
      >
        <div className="navbar__drawer-top">
          <Brand onClick={(event) => handleNavClick(event, "#home")} />
          <button
            ref={closeRef}
            className="navbar__drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="navbar__drawer-nav" aria-label="Navegación móvil">
          <ul role="list">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href} style={{ "--i": index }}>
                  <a
                    href={link.href}
                    className={isActive ? "is-active" : ""}
                    onClick={(event) => handleNavClick(event, link.href)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__drawer-foot">
          <div className="navbar__drawer-social">
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={19} />
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={19} />
            </a>
          </div>

          <a
            href="#contact"
            className="btn btn-primary navbar__drawer-cta"
            onClick={(event) => handleNavClick(event, "#contact")}
          >
            Hablemos de tu proyecto
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <span className="status navbar__drawer-status">
            <span className="status__dot" aria-hidden="true" />
            {PERSONAL.disponibilidad}
          </span>
        </div>
      </aside>
    </>
  );
}
