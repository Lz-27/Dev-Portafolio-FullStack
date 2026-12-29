/**
 * Contact — formulario con tipo de proyecto, accesos directos y contexto.
 */
import { useEffect, useRef, useState } from "react";
import {
  AlertCircle, ArrowUpRight, CheckCircle, ChevronDown, Clock,
  Loader2, Mail, MapPin, MessageCircle, Send,
} from "lucide-react";
import SectionHead from "../ui/SectionHead";
import { useReveal } from "../../hooks/useReveal";
import { useLocalTime } from "../../hooks/useLocalTime";
import { CONTACT, PERSONAL, SOCIAL } from "../../data/content";
import "./Contact.css";

const GithubIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LINK_ICONS = {
  Mail,
  Linkedin: LinkedinIcon,
  Github: GithubIcon,
  MessageCircle,
  Send,
};

const INITIAL = { name: "", email: "", subject: "", message: "" };
const QUICK_LABELS = ["Email", "WhatsApp"];

function ContactLink({ link }) {
  const Icon = LINK_ICONS[link.icon] ?? Mail;

  return (
    <a
      href={link.href}
      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="contact__link"
    >
      <span className="contact__link-icon" aria-hidden="true">
        <Icon size={17} />
      </span>
      <span className="contact__link-body">
        <span className="contact__link-label">{link.label}</span>
        <span className="contact__link-value">{link.value}</span>
      </span>
      <ArrowUpRight size={14} className="contact__link-arrow" aria-hidden="true" />
    </a>
  );
}

function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const successRef = useRef(null);

  useEffect(() => {
    if (status !== "success") return;

    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const validate = () => {
    const next = {};

    if (form.name.trim().length < 2) {
      next.name = "Escribe tu nombre (mínimo 2 caracteres).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Necesito un email válido para responderte.";
    }
    if (!form.subject) {
      next.subject = "Selecciona el tipo de proyecto.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Cuéntame un poco más (mínimo 10 caracteres).";
    }

    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("loading");
    setErrors({});

    try {
      const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";
      const response = await fetch(`${apiUrl}/messages/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || "No se pudo enviar el mensaje.");
      }

      setStatus("success");
      setForm(INITIAL);
    } catch (error) {
      setStatus("error");
      const fallback =
        "No se pudo conectar con el servidor. Escríbeme directo por email o WhatsApp.";
      setErrors({
        submit: error instanceof TypeError ? fallback : error.message || fallback,
      });
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        className="contact__success"
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        <span className="contact__success-icon" aria-hidden="true">
          <CheckCircle size={30} strokeWidth={1.5} />
        </span>
        <h3>Mensaje enviado</h3>
        <p>
          Gracias por escribirme. Voy a leer tu mensaje y te responderé
          en menos de 24 horas.
        </p>
        <div className="contact__success-actions">
          <button className="btn btn-outline" onClick={() => setStatus("idle")}>
            Enviar otro mensaje
          </button>
          <a
            href={SOCIAL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-quiet"
          >
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit} noValidate>
      <div className="contact__form-row">
        <div className={`contact__field${errors.name ? " is-invalid" : ""}`}>
          <label htmlFor="contact-name">
            Nombre <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Cómo te llamas"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <span id="contact-name-error" className="contact__error">{errors.name}</span>
          ) : null}
        </div>

        <div className={`contact__field${errors.email ? " is-invalid" : ""}`}>
          <label htmlFor="contact-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <span id="contact-email-error" className="contact__error">{errors.email}</span>
          ) : null}
        </div>
      </div>

      <div className={`contact__field${errors.subject ? " is-invalid" : ""}`}>
        <label htmlFor="contact-subject">
          Tipo de proyecto <span aria-hidden="true">*</span>
        </label>
        <div className="contact__select">
          <select
            id="contact-subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          >
            <option value="">Selecciona una opción</option>
            {CONTACT.tiposProyecto.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </div>
        {errors.subject ? (
          <span id="contact-subject-error" className="contact__error">{errors.subject}</span>
        ) : null}
      </div>

      <div className={`contact__field${errors.message ? " is-invalid" : ""}`}>
        <div className="contact__label-row">
          <label htmlFor="contact-message">
            Mensaje <span aria-hidden="true">*</span>
          </label>
          <span className="contact__counter" aria-hidden="true">
            {form.message.length} / 1200
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={1200}
          value={form.message}
          onChange={handleChange}
          placeholder="Contexto, objetivos, plazos y cualquier detalle que ayude a entender el problema."
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message ? (
          <span id="contact-message-error" className="contact__error">{errors.message}</span>
        ) : null}
      </div>

      {errors.submit ? (
        <div className="contact__banner" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errors.submit}</span>
        </div>
      ) : null}

      <div className="contact__form-foot">
        <p className="contact__form-note">
          <span className="status__dot" aria-hidden="true" />
          {PERSONAL.respuesta}
        </p>

        <button
          type="submit"
          className="btn btn-primary contact__submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <Loader2 size={17} className="spin" aria-hidden="true" />
              Enviando...
            </>
          ) : (
            <>
              Enviar mensaje
              <Send size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  const time = useLocalTime(PERSONAL.zonaHoraria);
  const infoRef = useReveal({ threshold: 0.1 });
  const formRef = useReveal({ threshold: 0.1 });
  const secondaryLinks = CONTACT.links.filter((link) => !QUICK_LABELS.includes(link.label));

  return (
    <section id="contact" className="contact section section--surface" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          title={
            <span id="contact-title">
              ¿Construimos <em className="serif">algo</em>?
            </span>
          }
          description={CONTACT.descripcion}
          aside={
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              {PERSONAL.disponibilidad}
            </span>
          }
        />

        <div className="contact__grid">
          {/* ── Información directa ── */}
          <div className="contact__info reveal" ref={infoRef}>
            <div className="contact__quick">
              <a
                href={SOCIAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__quick-card"
              >
                <span className="contact__quick-icon" aria-hidden="true">
                  <MessageCircle size={19} />
                </span>
                <span>
                  <span className="contact__quick-label">WhatsApp</span>
                  <strong>{PERSONAL.telefono}</strong>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a href={SOCIAL.email} className="contact__quick-card">
                <span className="contact__quick-icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <span>
                  <span className="contact__quick-label">Email</span>
                  <strong>{PERSONAL.email}</strong>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="contact__links">
              {secondaryLinks.map((link) => (
                <ContactLink key={link.label} link={link} />
              ))}
            </div>

            <div className="contact__meta">
              <span className="contact__meta-item">
                <MapPin size={14} aria-hidden="true" />
                {PERSONAL.ubicacion} · UTC-5
              </span>
              <span className="contact__meta-item">
                <Clock size={14} aria-hidden="true" />
                Hora local <strong>{time}</strong>
              </span>
            </div>
          </div>

          {/* ── Formulario ── */}
          <div className="contact__form-panel reveal" ref={formRef}>
            <div className="contact__form-head">
              <div>
                <span className="mono contact__form-label">Formulario</span>
                <h3>Cuéntame qué necesitas</h3>
              </div>
              <span className="contact__form-badge">01 / 01</span>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
