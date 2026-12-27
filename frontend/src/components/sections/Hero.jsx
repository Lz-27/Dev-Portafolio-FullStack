/**
 * Hero — primer viewport como tesis: ingeniería, sistemas y datos.
 * Momento focal: entrada por líneas + consola que se "ejecuta".
 */
import { ArrowDown, ArrowUpRight, Download, MapPin, MessageCircle } from "lucide-react";
import TechLogo from "../ui/TechLogo";
import { useMouseGlow } from "../../hooks/useMouseGlow";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useCountUpOnReveal } from "../../hooks/useCountUp";
import { PERSONAL, STATS } from "../../data/content";
import "./Hero.css";

const CONSOLE_LABELS = ["años", "proyectos", "certificados"];

function ConsoleMetric({ value, suffix, label }) {
  const { count, ref } = useCountUpOnReveal(value, 1600);

  return (
    <div className="console__metric" ref={ref}>
      <span className="console__metric-value">
        {count}
        <span>{suffix}</span>
      </span>
      <span className="console__metric-label">{label}</span>
    </div>
  );
}

function SystemConsole() {
  const typed = useTypewriter("whoami", { speed: 72, delay: 900 });
  const ready = typed.length >= 6;

  return (
    <div className={`console${ready ? " is-ready" : ""}`}>
      <div className="console__bar">
        <span className="console__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="console__title">~/profile — zsh</span>
        <span className="console__live">
          <i aria-hidden="true" />
          live
        </span>
      </div>

      <div className="console__body">
        <div className="console__prompt-line">
          <span className="console__prompt">$</span>
          <span className="console__command">{typed}</span>
          {ready ? null : <span className="caret" aria-hidden="true" />}
        </div>

        <div className="console__output" aria-hidden={!ready}>
          <div className="console__row">
            <span className="console__key">role</span>
            <span className="console__value">Ingeniero de Sistemas</span>
          </div>
          <div className="console__row">
            <span className="console__key">focus</span>
            <span className="console__value">Full Stack · Data · IA</span>
          </div>
          <div className="console__row">
            <span className="console__key">stack</span>
            <span className="console__value console__value--chips">
              <span>React</span>
              <span>FastAPI</span>
              <span>Python</span>
              <span>TensorFlow</span>
            </span>
          </div>
          <div className="console__prompt-line console__prompt-line--status">
            <span className="console__prompt">$</span>
            <span className="console__command">status</span>
          </div>
          <div className="console__status-line">
            <span className="status__dot" aria-hidden="true" />
            Disponible para nuevos proyectos
          </div>
        </div>
      </div>

      <div className="console__metrics">
        {STATS.slice(0, 3).map((stat, index) => (
          <ConsoleMetric
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={CONSOLE_LABELS[index]}
          />
        ))}
      </div>

      <span className="console__scan" aria-hidden="true" />
    </div>
  );
}

export default function Hero() {
  const heroRef = useMouseGlow();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__gradient" />
        <div className="hero__glow" />
        <div className="hero__grid blueprint-grid" />
        <div className="hero__beam" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__status hero-fade" style={{ "--fade-delay": "0.15s" }}>
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              {PERSONAL.disponibilidad}
            </span>
            <span className="hero__location">
              <MapPin size={13} aria-hidden="true" />
              {PERSONAL.ubicacion}
            </span>
          </div>

          <h1 className="hero__title">
            <span className="hero-line" style={{ "--line-delay": "0.2s" }}>
              <span>Software para</span>
            </span>
            <span className="hero-line" style={{ "--line-delay": "0.3s" }}>
              <span>problemas que</span>
            </span>
            <span className="hero-line" style={{ "--line-delay": "0.4s" }}>
              <span>
                <em className="serif">importan.</em>
              </span>
            </span>
          </h1>

          <p className="hero__lede hero-fade" style={{ "--fade-delay": "0.55s" }}>
            {PERSONAL.descripcion}
          </p>

          <div className="hero__actions hero-fade" style={{ "--fade-delay": "0.68s" }}>
            <button className="btn btn-primary btn-lg" onClick={() => scrollTo("projects")}>
              Ver proyectos
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => scrollTo("contact")}>
              <MessageCircle size={17} aria-hidden="true" />
              Hablemos
            </button>
            <a
              href={PERSONAL.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet hero__cv"
            >
              <Download size={15} aria-hidden="true" />
              Descargar CV
            </a>
          </div>

          <div className="hero__meta hero-fade" style={{ "--fade-delay": "0.8s" }}>
            <span>Full Stack</span>
            <span className="hero__meta-sep" aria-hidden="true" />
            <span>Data Science</span>
            <span className="hero__meta-sep" aria-hidden="true" />
            <span>Machine Learning</span>
          </div>
        </div>

        <div className="hero__visual hero-fade" style={{ "--fade-delay": "0.5s" }}>
          <div className="hero__orbit hero__orbit--one" aria-hidden="true">
            <span />
          </div>
          <div className="hero__orbit hero__orbit--two" aria-hidden="true">
            <span />
          </div>

          <SystemConsole />

          <div
            className="hero__chip hero__chip--py float-anim"
            role="img"
            aria-label="Python"
            title="Python"
            style={{ "--chip": "#3776AB" }}
          >
            <TechLogo name="python" size={22} />
          </div>
          <div
            className="hero__chip hero__chip--rx float-alt"
            role="img"
            aria-label="React"
            title="React"
            style={{ "--chip": "#61DAFB" }}
          >
            <TechLogo name="react" size={22} />
          </div>
          <div
            className="hero__chip hero__chip--tf float-anim"
            role="img"
            aria-label="TensorFlow"
            title="TensorFlow"
            style={{ "--chip": "#FF6F00", animationDelay: "1.1s" }}
          >
            <TechLogo name="tensorflow" size={22} />
          </div>
        </div>
      </div>

      <button
        className="hero__scroll"
        onClick={() => scrollTo("about")}
        aria-label="Bajar a Sobre mí"
      >
        <span className="hero__scroll-line" aria-hidden="true">
          <span />
        </span>
        <span className="hero__scroll-label">scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </button>
    </section>
  );
}
