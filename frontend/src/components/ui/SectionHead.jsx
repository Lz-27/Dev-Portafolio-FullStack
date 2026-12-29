/**
 * SectionHead — cabecera compartida sin kicker.
 * El título sostiene la jerarquía; el aside lleva acciones o metadatos.
 */
export default function SectionHead({ title, description, aside, align = "split" }) {
  return (
    <header className={`section-head${align === "center" ? " section-head--center" : ""}`}>
      <div className="section-head__main">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {aside ? <div className="section-head__aside">{aside}</div> : null}
    </header>
  );
}
