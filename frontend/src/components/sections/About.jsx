/**
 * About — identidad, narrativa, servicios y método de trabajo.
 */
import {
  ArrowUpRight, BrainCircuit, Check, Code2, Download, LayoutDashboard,
  Layers, MapPin, PenTool, Rocket, Search, Server, Workflow, Zap,
} from "lucide-react";
import { useReveal, useRevealGroup } from "../../hooks/useReveal";
import { useLocalTime } from "../../hooks/useLocalTime";
import { ABOUT, PERSONAL, SOCIAL } from "../../data/content";
import "./About.css";

const ICON_MAP = {
  BrainCircuit,
  Code2,
  LayoutDashboard,
  Layers,
  PenTool,
  Rocket,
  Search,
  Server,
  Workflow,
  Zap,
};

const TOTAL_DELIVERABLES = ABOUT.servicios.reduce(
  (total, service) => total + service.tags.length,
  0
);

export default function About() {
  const time = useLocalTime(PERSONAL.zonaHoraria);
  const identityRef = useReveal({ threshold: 0.12 });
  const contentRef = useReveal({ threshold: 0.1 });
  const offerRef = useRevealGroup({ threshold: 0.06 });
  const methodRef = useRevealGroup({ threshold: 0.05 });
  const principlesRef = useRevealGroup({ threshold: 0.1 });
  const softRef = useReveal({ threshold: 0.15 });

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
            <span className="mono about__eyebrow">Sobre mí</span>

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

        {/* ── Servicios y entregables ── */}
        <div className="about__offer" aria-label="Servicios y entregables" ref={offerRef}>
          <header className="about__block-head reveal">
            <div>
              <span className="mono about__kicker">Servicios</span>
              <h3 className="about__block-title">
                Qué puedo <em className="serif">construir contigo</em>
              </h3>
            </div>
            <span className="mono about__block-count">
              {String(ABOUT.servicios.length).padStart(2, "0")} frentes ·{" "}
              {TOTAL_DELIVERABLES} entregables
            </span>
          </header>

          <div className="about__offer-grid">
            {ABOUT.servicios.map((service, index) => {
              const Icon = ICON_MAP[service.icon] ?? Code2;

              return (
                <article
                  className="about__offer-item reveal"
                  key={service.id}
                  style={{ "--i": index }}
                >
                  <div className="about__offer-top">
                    <span className="about__offer-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                    <span className="mono about__offer-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h4 className="about__offer-label">{service.label}</h4>

                  <div className="about__offer-tags">
                    {service.tags.map((tag) => (
                      <span className="tag tag--plain" key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ── Método de trabajo ── */}
        <div className="about__method" aria-label="Cómo trabajo" ref={methodRef}>
          <header className="about__block-head reveal">
            <div>
              <span className="mono about__kicker">Método</span>
              <h3 className="about__block-title">
                Cómo <em className="serif">trabajo</em>
              </h3>
            </div>
            <span className="mono about__block-count">
              {String(ABOUT.proceso.length).padStart(2, "0")} fases · Sin cajas negras
            </span>
          </header>

          <div className="about__method-grid">
            <ol className="about__steps" role="list">
              {ABOUT.proceso.map((step, index) => {
                const Icon = ICON_MAP[step.icon] ?? Code2;

                return (
                  <li
                    className="about__step reveal"
                    key={step.title}
                    style={{ "--i": index }}
                  >
                    <div className="about__step-top">
                      <span className="about__step-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.7} />
                      </span>
                      <span className="mono about__step-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </li>
                );
              })}
            </ol>

            <aside className="about__commitments reveal" aria-label="Compromisos">
              <span className="mono about__kicker">Compromisos</span>
              <p className="about__commitments-lead">
                Lo que puedes esperar en cada entrega.
              </p>
              <ul role="list">
                {ABOUT.compromisos.map((item) => (
                  <li key={item}>
                    <span className="about__check" aria-hidden="true">
                      <Check size={12} strokeWidth={2.4} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>

        {/* ── Principios ── */}
        <div className="about__principles" ref={principlesRef}>
          {ABOUT.principios.map((principle, index) => (
            <article
              className="about__principle reveal"
              key={principle.title}
              style={{ "--i": index }}
            >
              <span className="mono about__principle-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </article>
          ))}
        </div>

        {/* ── Competencias ── */}
        <div className="about__soft reveal" ref={softRef}>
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
