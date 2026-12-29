/**
 * Projects — galería filtrable con ritmo editorial y casos de estudio.
 * Cada proyecto usa una visual abstracta generada por categoría.
 */
import { useMemo, useState } from "react";
import {
  ArrowUpRight, BrainCircuit, Code2, ExternalLink, LayoutDashboard,
  Monitor, Server,
} from "lucide-react";
import SectionHead from "../ui/SectionHead";
import Modal from "../ui/Modal";
import { useReveal } from "../../hooks/useReveal";
import { PROJECTS, PROJECT_CATEGORIES } from "../../data/content";
import "./Projects.css";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const CATEGORY_ICONS = {
  frontend: LayoutDashboard,
  fullstack: Code2,
  data: BrainCircuit,
  desktop: Monitor,
  backend: Server,
};

/* ─── Visual abstracta por categoría ───────────────────────────────────────── */

function DataVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <g stroke="var(--border-subtle)" strokeWidth="1">
        <line x1="22" y1="48" x2="378" y2="48" />
        <line x1="22" y1="86" x2="378" y2="86" />
        <line x1="22" y1="124" x2="378" y2="124" />
        <line x1="22" y1="162" x2="378" y2="162" />
        <line x1="22" y1="200" x2="378" y2="200" />
      </g>

      <g fill="var(--brand-secondary)" opacity="0.28">
        <rect x="42" y="168" width="20" height="32" rx="3" />
        <rect x="82" y="150" width="20" height="50" rx="3" />
        <rect x="122" y="158" width="20" height="42" rx="3" />
        <rect x="162" y="132" width="20" height="68" rx="3" />
        <rect x="202" y="144" width="20" height="56" rx="3" />
        <rect x="242" y="116" width="20" height="84" rx="3" />
        <rect x="282" y="128" width="20" height="72" rx="3" />
        <rect x="322" y="96" width="20" height="104" rx="3" />
      </g>

      <path
        d="M22 170 C56 162 70 132 104 140 C138 148 152 112 186 118 C220 124 234 86 268 92 C302 98 318 62 352 52 L378 44"
        stroke="var(--brand-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M22 170 C56 162 70 132 104 140 C138 148 152 112 186 118 C220 124 234 86 268 92 C302 98 318 62 352 52 L378 44 L378 200 L22 200 Z"
        fill="var(--brand-primary)"
        opacity="0.07"
      />

      <g fill="var(--brand-primary)">
        <circle cx="104" cy="140" r="3.5" />
        <circle cx="186" cy="118" r="3.5" />
        <circle cx="268" cy="92" r="3.5" />
        <circle cx="352" cy="52" r="3.5" />
      </g>
    </svg>
  );
}

function FullstackVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <rect x="22" y="26" width="166" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <rect x="36" y="42" width="58" height="9" rx="4.5" fill="var(--brand-primary)" opacity="0.8" />
      <rect x="36" y="62" width="132" height="6" rx="3" fill="var(--text-faint)" opacity="0.45" />
      <rect x="36" y="76" width="108" height="6" rx="3" fill="var(--text-faint)" opacity="0.3" />
      <rect x="36" y="100" width="132" height="34" rx="6" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <rect x="46" y="110" width="42" height="6" rx="3" fill="var(--brand-primary)" opacity="0.5" />
      <rect x="46" y="121" width="86" height="4" rx="2" fill="var(--text-faint)" opacity="0.4" />
      <rect x="36" y="144" width="62" height="34" rx="6" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <rect x="106" y="144" width="62" height="34" rx="6" fill="var(--bg-card)" stroke="var(--border-subtle)" />

      <rect x="206" y="26" width="172" height="76" rx="12" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <circle cx="228" cy="48" r="7" fill="var(--brand-primary)" opacity="0.75" />
      <rect x="244" y="44" width="70" height="7" rx="3.5" fill="var(--text-secondary)" opacity="0.5" />
      <rect x="224" y="66" width="132" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.4" />
      <rect x="224" y="79" width="96" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.3" />

      <rect x="206" y="116" width="172" height="78" rx="12" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <rect x="224" y="134" width="50" height="7" rx="3.5" fill="var(--brand-secondary)" opacity="0.8" />
      <rect x="224" y="152" width="134" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.4" />
      <rect x="224" y="166" width="110" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.3" />
      <rect x="224" y="180" width="76" height="5" rx="2.5" fill="var(--brand-primary)" opacity="0.55" />

      <path d="M188 100 H206" stroke="var(--brand-primary)" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
      <path d="M188 155 H206" stroke="var(--brand-primary)" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
    </svg>
  );
}

function BackendVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <g stroke="var(--border-default)" strokeWidth="1.5" strokeDasharray="4 5">
        <path d="M200 110 L88 58" />
        <path d="M200 110 L312 58" />
        <path d="M200 110 L88 166" />
        <path d="M200 110 L312 166" />
      </g>

      <rect x="52" y="38" width="72" height="40" rx="9" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <text x="88" y="62" textAnchor="middle" className="pv-label">AUTH</text>

      <rect x="276" y="38" width="72" height="40" rx="9" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <text x="312" y="62" textAnchor="middle" className="pv-label">CACHE</text>

      <rect x="52" y="146" width="72" height="40" rx="9" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <text x="88" y="170" textAnchor="middle" className="pv-label">DB</text>

      <rect x="276" y="146" width="72" height="40" rx="9" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <text x="312" y="170" textAnchor="middle" className="pv-label">JOBS</text>

      <rect x="156" y="82" width="88" height="56" rx="12" fill="var(--brand-primary-soft)" stroke="var(--brand-primary)" />
      <text x="200" y="108" textAnchor="middle" className="pv-label pv-label--accent">API</text>
      <text x="200" y="122" textAnchor="middle" className="pv-label">GATEWAY</text>

      <circle cx="200" cy="110" r="46" stroke="var(--brand-primary)" strokeWidth="1" opacity="0.18" />
    </svg>
  );
}

function DesktopVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <rect x="48" y="22" width="304" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <path d="M48 46 H352" stroke="var(--border-subtle)" />
      <circle cx="64" cy="34" r="3" fill="#ff5f56" />
      <circle cx="76" cy="34" r="3" fill="#ffbd2e" />
      <circle cx="88" cy="34" r="3" fill="#27c93f" />

      <rect x="62" y="60" width="76" height="122" rx="7" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <rect x="72" y="74" width="52" height="7" rx="3.5" fill="var(--brand-primary)" opacity="0.7" />
      <rect x="72" y="92" width="42" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.5" />
      <rect x="72" y="106" width="48" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.4" />
      <rect x="72" y="120" width="36" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.3" />

      <rect x="152" y="60" width="184" height="24" rx="6" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <rect x="162" y="68" width="46" height="7" rx="3.5" fill="var(--text-secondary)" opacity="0.55" />

      <g fill="var(--bg-card)" stroke="var(--border-subtle)">
        <rect x="152" y="94" width="184" height="18" rx="4" />
        <rect x="152" y="118" width="184" height="18" rx="4" />
        <rect x="152" y="142" width="184" height="18" rx="4" />
        <rect x="152" y="166" width="184" height="18" rx="4" />
      </g>
      <g fill="var(--text-faint)" opacity="0.5">
        <rect x="162" y="100" width="58" height="5" rx="2.5" />
        <rect x="162" y="124" width="74" height="5" rx="2.5" />
        <rect x="162" y="148" width="48" height="5" rx="2.5" />
        <rect x="162" y="172" width="66" height="5" rx="2.5" />
      </g>
      <g fill="var(--brand-primary)" opacity="0.7">
        <rect x="300" y="100" width="24" height="5" rx="2.5" />
        <rect x="300" y="124" width="24" height="5" rx="2.5" />
        <rect x="300" y="148" width="24" height="5" rx="2.5" />
        <rect x="300" y="172" width="24" height="5" rx="2.5" />
      </g>
    </svg>
  );
}

function FrontendVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <rect x="28" y="24" width="344" height="172" rx="12" fill="var(--bg-elevated)" stroke="var(--border-default)" />
      <path d="M28 50 H372" stroke="var(--border-subtle)" />
      <circle cx="44" cy="37" r="3" fill="#ff5f56" />
      <circle cx="56" cy="37" r="3" fill="#ffbd2e" />
      <circle cx="68" cy="37" r="3" fill="#27c93f" />

      <rect x="44" y="64" width="150" height="10" rx="5" fill="var(--brand-primary)" opacity="0.85" />
      <rect x="44" y="82" width="110" height="7" rx="3.5" fill="var(--text-secondary)" opacity="0.5" />
      <rect x="44" y="98" width="86" height="6" rx="3" fill="var(--text-faint)" opacity="0.35" />
      <rect x="44" y="118" width="64" height="22" rx="6" fill="var(--brand-primary)" opacity="0.7" />

      <rect x="210" y="64" width="146" height="62" rx="8" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <circle cx="232" cy="86" r="9" fill="var(--brand-secondary)" opacity="0.6" />
      <rect x="250" y="80" width="78" height="6" rx="3" fill="var(--text-faint)" opacity="0.45" />
      <rect x="250" y="92" width="56" height="5" rx="2.5" fill="var(--text-faint)" opacity="0.3" />

      <g fill="var(--bg-card)" stroke="var(--border-subtle)">
        <rect x="44" y="152" width="98" height="28" rx="7" />
        <rect x="152" y="152" width="98" height="28" rx="7" />
        <rect x="260" y="152" width="96" height="28" rx="7" />
      </g>
      <g fill="var(--brand-primary)" opacity="0.55">
        <rect x="56" y="163" width="34" height="5" rx="2.5" />
        <rect x="164" y="163" width="44" height="5" rx="2.5" />
        <rect x="272" y="163" width="38" height="5" rx="2.5" />
      </g>
    </svg>
  );
}

function DefaultVisual() {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <path d="M150 64 L92 110 L150 156" stroke="var(--brand-primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M250 64 L308 110 L250 156" stroke="var(--brand-secondary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M222 52 L178 168" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const VISUALS = {
  data: DataVisual,
  fullstack: FullstackVisual,
  backend: BackendVisual,
  desktop: DesktopVisual,
  frontend: FrontendVisual,
};

function ProjectVisual({ project }) {
  const Visual = VISUALS[project.categoria] ?? DefaultVisual;

  return (
    <div className={`project-visual project-visual--${project.categoria}`}>
      <div className="project-visual__bar">
        <span className="project-visual__dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="project-visual__url">~/projects/{project.slug}</span>
        <span className="project-visual__badge">{project.categoriaLabel}</span>
      </div>
      <div className={`project-visual__canvas${project.imagen ? " project-visual__canvas--image" : ""}`}>
        {project.imagen ? (
          <img
            src={project.imagen}
            alt={project.titulo}
            className="project-visual__image"
            loading="lazy"
          />
        ) : (
          <Visual />
        )}
      </div>
      <span className="project-visual__glow" aria-hidden="true" />
    </div>
  );
}

/* ─── Card ─────────────────────────────────────────────────────────────────── */

function ProjectCard({ project, span, index, onOpen }) {
  const Icon = CATEGORY_ICONS[project.categoria] ?? Code2;
  const visibleTech = project.tecnologias.slice(0, 4);
  const extraTech = project.tecnologias.length - visibleTech.length;

  return (
    <article
      className={`project-card project-card--span-${span}`}
      style={{ "--card-delay": `${Math.min(index, 6) * 55}ms` }}
    >
      <button
        className="project-card__visual-button"
        onClick={() => onOpen(project)}
        aria-label={`Ver detalles de ${project.titulo}`}
      >
        <ProjectVisual project={project} />
        <span className="project-card__visual-hint" aria-hidden="true">
          Ver caso <ArrowUpRight size={14} />
        </span>
      </button>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">
            <Icon size={13} aria-hidden="true" />
            {project.categoriaLabel}
          </span>
          {project.destacado ? (
            <span className="project-card__featured">Destacado</span>
          ) : null}
        </div>

        <h3 className="project-card__title">
          <button onClick={() => onOpen(project)}>{project.titulo}</button>
        </h3>

        <p className="project-card__description">{project.descripcion}</p>

        <div className="project-card__tags">
          {visibleTech.map((tech) => (
            <span className="tag tag--plain" key={tech}>{tech}</span>
          ))}
          {extraTech > 0 ? <span className="tag tag--plain">+{extraTech}</span> : null}
        </div>

        <div className="project-card__footer">
          <button className="link-arrow project-card__more" onClick={() => onOpen(project)}>
            Ver caso
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>

          <div className="project-card__links">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver código de ${project.titulo}`}
              >
                <GithubIcon size={16} />
              </a>
            ) : null}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver demo de ${project.titulo}`}
              >
                <ExternalLink size={15} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ─── Modal de proyecto ────────────────────────────────────────────────────── */

function ProjectModal({ project, onClose }) {
  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      title={project?.titulo ?? "Detalle del proyecto"}
      className="project-modal"
    >
      {project ? (
        <div className="project-modal__layout">
          <div className="project-modal__visual">
            <ProjectVisual project={project} />
          </div>

          <div className="project-modal__content">
            <div className="project-modal__meta">
              <span className="tag tag--accent">{project.categoriaLabel}</span>
              {project.destacado ? <span className="project-modal__featured">Destacado</span> : null}
            </div>

            <h3 className="project-modal__title">{project.titulo}</h3>
            <p className="project-modal__details">{project.detalles || project.descripcion}</p>

            <div className="project-modal__stack">
              <span className="mono project-modal__label">Stack</span>
              <div className="project-modal__tags">
                {project.tecnologias.map((tech) => (
                  <span className="tag tag--plain" key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-modal__actions">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <GithubIcon size={16} />
                  Ver código
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Ver demo
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

/* ─── Sección ──────────────────────────────────────────────────────────────── */

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const gridRef = useReveal({ threshold: 0.04 });

  const filters = useMemo(
    () =>
      PROJECT_CATEGORIES.map((category) => ({
        ...category,
        count:
          category.id === "all"
            ? PROJECTS.length
            : PROJECTS.filter((project) => project.categoria === category.id).length,
      })).filter((category) => category.count > 0),
    []
  );

  const filtered = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categoria === filter),
    [filter]
  );

  const spanFor = (index) => {
    if (filtered.length === 1) return 12;
    if (filtered.length === 2) return 6;
    if (index < 2) return 6;
    if (index === 2) return 12;
    return 4;
  };

  return (
    <section id="projects" className="projects section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead
          title={
            <span id="projects-title">
              Casos, no solo <em className="serif">capturas</em>
            </span>
          }
          description="Proyectos donde la arquitectura, los datos y la interfaz tuvieron que funcionar juntos. Abre cada caso para ver el problema y la solución."
          aside={
            <div className="projects__filters" role="group" aria-label="Filtrar proyectos">
              {filters.map((category) => (
                <button
                  key={category.id}
                  className={`filter${filter === category.id ? " is-active" : ""}`}
                  onClick={() => setFilter(category.id)}
                  aria-pressed={filter === category.id}
                >
                  {category.label}
                  <span className="filter__count">{category.count}</span>
                </button>
              ))}
            </div>
          }
        />

        <div className="projects__grid reveal" ref={gridRef}>
          {filtered.map((project, index) => (
            <ProjectCard
              key={`${filter}-${project.id}`}
              project={project}
              span={spanFor(index)}
              index={index}
              onOpen={setSelected}
            />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="projects__empty">
            <Code2 size={36} aria-hidden="true" />
            <p>No hay proyectos en esta categoría.</p>
            <button className="btn btn-outline btn-sm" onClick={() => setFilter("all")}>
              Ver todos
            </button>
          </div>
        ) : null}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
