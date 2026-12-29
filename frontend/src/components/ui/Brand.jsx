/**
 * Brand — marca tipográfica reutilizable (navbar + footer).
 */
import "./Brand.css";

export default function Brand({ href = "#home", onClick, className = "" }) {
  return (
    <a
      href={href}
      className={`brand ${className}`.trim()}
      onClick={onClick}
      aria-label="Ir al inicio"
    >
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 7.5 9.5 12l-5 4.5" />
          <path d="M12.5 16.5h7" />
        </svg>
      </span>
      <span className="brand__word">
        <span className="brand__name">Ing. Sistemas</span>
        <span className="brand__sub">Full Stack &amp; Data</span>
      </span>
    </a>
  );
}
