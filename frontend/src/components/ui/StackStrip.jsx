/**
 * StackStrip — banda de logotipos entre el hero y "Sobre mí".
 * Solo muestra los logos de las tecnologías, sin nombres visibles.
 */
import { SKILLS_CATEGORIES } from "../../data/content";
import TechLogo from "./TechLogo";
import "./StackStrip.css";

const STACK = SKILLS_CATEGORIES.flatMap((category) => category.skills);

export default function StackStrip() {
  const ticker = [...STACK, ...STACK];

  return (
    <section className="stack-strip" aria-label="Tecnologías con las que trabajo">
      <div className="container stack-strip__inner">
        <span className="stack-strip__label">
          <span className="status__dot" aria-hidden="true" />
          Stack de trabajo
        </span>

        <div className="marquee stack-strip__marquee">
          <div className="marquee-track" style={{ "--marquee-duration": "64s" }}>
            {ticker.map((tech, index) => (
              <span
                className="stack-strip__item"
                key={`${tech.icon}-${index}`}
                role="img"
                aria-label={tech.name}
                title={tech.name}
                aria-hidden={index >= STACK.length ? "true" : undefined}
                style={{ "--skill": tech.color }}
              >
                <TechLogo name={tech.icon} size={21} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
