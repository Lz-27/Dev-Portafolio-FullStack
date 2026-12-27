/**
 * About — identidad visual + narrativa + principios de trabajo.
 */
import {
  ArrowUpRight, BrainCircuit, Code2, Download, Layers, MapPin, Zap,
} from "lucide-react";
import { useReveal, useRevealGroup } from "../../hooks/useReveal";
import { useLocalTime } from "../../hooks/useLocalTime";
import { ABOUT, PERSONAL, SOCIAL } from "../../data/content";
import "./About.css";

const ICON_MAP = { Code2, BrainCircuit, Layers, Zap };

export default function About() {
  const time = useLocalTime(PERSONAL.zonaHoraria);
  const identityRef = useReveal({ threshold: 0.12 });
  const contentRef = useReveal({ threshold: 0.1 });
  const principlesRef = useRevealGroup({ threshold: 0.1 });

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about__layout">
          {/* ── Identidad ── */}
          <aside className="about__identity reveal reveal--left" ref={identityRef}>
            <div className="about__portrait">
              <div className="about__portrait-grid blueprint-grid" aria-hidden="true" />
              <div className="about__portrait-glow" aria-hidden="true" />

              <span className="about__corner about__corner--tl" aria-hidden="true" />
              <span className="about__corner about__corner--tr" aria-hidden="true" />
              <span className="about__corner about__corner--bl" aria-hidden="true" />
              <span className="about__corner about__corner--br" aria-hidden="true" />

              {PERSONAL.foto ? (
                <img
                  src={PERSONAL.foto}
                  alt={`Retrato de ${PERSONAL.nombre}`}
                  className="about__photo"
                  loading="lazy"
                />
              ) : (
                <div className="about__monogram" aria-hidden="true">
                  <span>IS</span>
                  <small>Ingeniero de Sistemas</small>
                </div>
              )}

              <div className="about__portrait-foot">
                <span className="status">
                  <span className="status__dot" aria-hidden="true" />
                  Disponible
                </span>
                <span className="about__portrait-place">
                  <MapPin size={12} aria-hidden="true" />
                  Lima, PE
                </span>
              </div>
            </div>

            <div className="about__facts">
              <div className="about__fact">
                <span className="mono">Enfoque</span>
                <strong>Full Stack &amp; Data</strong>
              </div>
              <div className="about__fact">
                <span className="mono">Base</span>
                <strong>Lima, Perú</strong>
              </div>
              <div className="about__fact">
                <span className="mono">Hora local</span>
                <strong className="about__time">
                  {time}
                  <span>UTC-5</span>
                </strong>
              </div>
            </div>
          </aside>

          {/* ── Contenido ── */}
          <div className="about__content reveal" ref={contentRef}>
            <h2 id="about-title" className="about__quote">
              La tecnología importa cuando{" "}
              <em className="serif">resuelve algo que importa.</em>
            </h2>

            <div className="about__text">
              {ABOUT.parrafos.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="about__strengths" aria-label="Áreas de especialidad">
              {ABOUT.fortalezas.map(({ icon, label }) => {
                const Icon = ICON_MAP[icon] ?? Code2;
                return (
                  <span className="about__strength" key={label}>
                    <Icon size={15} aria-hidden="true" />
                    {label}
                  </span>
                );
              })}
            </div>

            <div className="about__offer" aria-label="Servicios y entregables">
              <div className="about__offer-head">
                <span className="mono">Servicios</span>
                <span className="mono about__offer-count">
                  {String(ABOUT.servicios.length).padStart(2, "0")} frentes
                </span>
              </div>
              <div className="about__offer-grid">
                {ABOUT.servicios.map((service) => (
                  <div className="about__offer-item" key={service.id}>
                    <span className="about__offer-label">{service.label}</span>
                    <div className="about__offer-tags">
                      {service.tags.map((tag) => (
                        <span className="tag tag--plain" key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about__principles" ref={principlesRef}>
              {ABOUT.principios.map((principle) => (
                <article className="about__principle reveal" key={principle.title}>
                  <span className="about__principle-mark" aria-hidden="true" />
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="about__actions">
              <a
                href={PERSONAL.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Download size={16} aria-hidden="true" />
                Descargar CV
              </a>
              <button className="btn btn-quiet" onClick={scrollToContact}>
                Hablemos de tu proyecto
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Competencias ── */}
        <div className="about__soft">
          <span className="mono">Competencias</span>
          <ul className="about__soft-list" role="list">
            {ABOUT.softSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <a
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow about__linkedin"
          >
            LinkedIn
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
