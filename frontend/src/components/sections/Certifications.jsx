/**
 * Certifications — credenciales con igual jerarquía visual.
 * Grid uniforme: cada certificado ocupa una tarjeta con el mismo peso,
 * media 4:3 (imagen real o portada tipográfica) y acceso a detalle/credencial.
 */
import { useMemo, useState } from "react";
import { ArrowUpRight, Award, BadgeCheck, ExternalLink } from "lucide-react";
import SectionHead from "../ui/SectionHead";
import Modal from "../ui/Modal";
import { useReveal } from "../../hooks/useReveal";
import { CERTIFICATIONS, CERT_CATEGORIES } from "../../data/content";
import "./Certifications.css";

function CertMedia({ cert, variant = "card" }) {
  return (
    <div className={`cert-media cert-media--${variant}`}>
      {cert.imagen ? (
        <img
          src={cert.imagen}
          alt={`Certificado: ${cert.titulo}`}
          className="cert-media__image"
          loading="lazy"
        />
      ) : (
        <div className="cert-media__cover" aria-hidden="true">
          <span className="cert-media__grid blueprint-grid" />
          <span className="cert-media__glow" />
          <span className="cert-media__seal">
            <Award size={22} strokeWidth={1.4} />
          </span>
          <span className="cert-media__issuer">{cert.emisor}</span>
          <span className="cert-media__title">{cert.titulo}</span>
          <span className="cert-media__year">{cert.fecha}</span>
        </div>
      )}
    </div>
  );
}

function CertCard({ cert, index, onOpen }) {
  return (
    <article className="cert-card" style={{ "--i": index }}>
      <div className="cert-card__media">
        <button
          type="button"
          className="cert-card__media-btn"
          onClick={() => onOpen(cert)}
          aria-label={`Ver detalles de ${cert.titulo}`}
        >
          <CertMedia cert={cert} />
          <span className="cert-card__index mono" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="cert-card__badge">
            <BadgeCheck size={12} aria-hidden="true" />
            Verificada
          </span>
          <span className="cert-card__open" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </button>
      </div>

      <div className="cert-card__body">
        <div className="cert-card__meta">
          <span className="tag tag--accent">{cert.categoriaLabel}</span>
          <span className="mono cert-card__year">{cert.fecha}</span>
        </div>

        <h3 className="cert-card__title">{cert.titulo}</h3>
        <p className="cert-card__issuer">
          Emitido por <strong>{cert.emisor}</strong>
        </p>
        <p className="cert-card__description">{cert.descripcion}</p>

        <div className="cert-card__skills">
          {cert.habilidades.map((skill) => (
            <span className="tag tag--plain" key={skill}>{skill}</span>
          ))}
        </div>

        <div className="cert-card__actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onOpen(cert)}
          >
            Ver detalle
          </button>
          {cert.credencial ? (
            <a
              href={cert.credencial}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              Credencial
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function CertModal({ cert, onClose }) {
  return (
    <Modal
      open={Boolean(cert)}
      onClose={onClose}
      title={cert?.titulo ?? "Certificación"}
      className="cert-modal"
    >
      {cert ? (
        <div className="cert-modal__layout">
          <div className="cert-modal__media">
            <CertMedia cert={cert} variant="modal" />
          </div>

          <div className="cert-modal__content">
            <div className="cert-modal__meta">
              <span className="tag tag--accent">{cert.categoriaLabel}</span>
              <span className="mono">{cert.fecha}</span>
            </div>

            <h3 className="cert-modal__title">{cert.titulo}</h3>
            <p className="cert-modal__issuer">
              Emitido por <strong>{cert.emisor}</strong>
            </p>
            <p className="cert-modal__description">{cert.descripcion}</p>

            <div className="cert-modal__skills">
              <span className="mono cert-modal__label">Competencias</span>
              <div className="cert-modal__tags">
                {cert.habilidades.map((skill) => (
                  <span className="tag tag--plain" key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            {cert.credencial ? (
              <div className="cert-modal__actions">
                <a
                  href={cert.credencial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Ver credencial
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const gridRef = useReveal({ threshold: 0.04 });

  const filters = useMemo(
    () =>
      CERT_CATEGORIES.map((category) => ({
        ...category,
        count:
          category.id === "all"
            ? CERTIFICATIONS.length
            : CERTIFICATIONS.filter((cert) => cert.categoria === category.id).length,
      })).filter((category) => category.count > 0),
    []
  );

  const filtered = useMemo(
    () =>
      filter === "all"
        ? CERTIFICATIONS
        : CERTIFICATIONS.filter((cert) => cert.categoria === filter),
    [filter]
  );

  return (
    <section
      id="certifications"
      className="certifications section section--surface"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <SectionHead
          title={
            <span id="certifications-title">
              Aprendizaje <em className="serif">verificable</em>
            </span>
          }
          description="Formación continua con credenciales que puedo mostrar. Cada certificado respalda una herramienta o una forma de pensar."
          aside={
            <div className="certs__filters" role="group" aria-label="Filtrar certificaciones">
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

        <div className="certs__grid reveal" ref={gridRef}>
          {filtered.map((cert, index) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={index}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
