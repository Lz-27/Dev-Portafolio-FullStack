/**
 * Skills — stack visual por categorías.
 * Cada tecnología se presenta solo con su logotipo (sin nombres visibles);
 * el nombre se conserva en aria-label/title para accesibilidad.
 */
import {
  Bot, BrainCircuit, Code2, Monitor, Server, Terminal, Wrench,
} from "lucide-react";
import SectionHead from "../ui/SectionHead";
import TechLogo from "../ui/TechLogo";
import { useReveal, useRevealGroup } from "../../hooks/useReveal";
import { SKILLS_CATEGORIES } from "../../data/content";
import "./Skills.css";

const CATEGORY_ICONS = {
  Bot, BrainCircuit, Code2, Monitor, Server, Terminal, Wrench,
};

const totalSkills = SKILLS_CATEGORIES.reduce(
  (total, category) => total + category.skills.length,
  0
);

export default function Skills() {
  const headRef = useReveal({ threshold: 0.2 });
  const matrixRef = useRevealGroup({ threshold: 0.05 });

  return (
    <section id="skills" className="skills section section--surface" aria-labelledby="skills-title">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <SectionHead
            title={
              <span id="skills-title">
                Herramientas para <em className="serif">resolver</em>
              </span>
            }
            description="Un stack elegido por criterio, no por moda. Estas son las piezas con las que diseño, construyo y despliego productos completos."
            aside={<span className="mono skills__count">{totalSkills} tecnologías</span>}
          />
        </div>

        <div className="skills__board" ref={matrixRef}>
          {SKILLS_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] ?? Code2;

            return (
              <article
                className={`skill-group skill-group--${category.id} reveal`}
                key={category.id}
              >
                <header className="skill-group__head">
                  <span className="skill-group__icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={1.7} />
                  </span>
                  <h3>{category.label}</h3>
                  <span className="skill-group__count mono" aria-hidden="true">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </header>

                <ul className="skill-group__grid" role="list">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <span
                        className="tech-tile"
                        role="img"
                        aria-label={skill.name}
                        title={skill.name}
                        style={{ "--skill": skill.color }}
                      >
                        <TechLogo name={skill.icon} size={26} />
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
