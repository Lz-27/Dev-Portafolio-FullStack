/**
 * useMouseGlow — luz que sigue al cursor dentro de una tarjeta.
 * Escribe --mx / --my en píxeles para que el CSS pinte el radial.
 * Solo se activa en punteros finos (desktop), nunca en táctil.
 */
import { useEffect, useRef } from "react";

export function useMouseGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;

    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        el.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    };

    el.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
