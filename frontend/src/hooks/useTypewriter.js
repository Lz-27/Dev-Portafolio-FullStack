/**
 * useTypewriter — escribe una cadena una sola vez, con retardo inicial.
 * Si el usuario prefiere movimiento reducido, devuelve el texto completo.
 */
import { useEffect, useState } from "react";

export function useTypewriter(text, { speed = 55, delay = 500 } = {}) {
  const [output, setOutput] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? text : "";
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let index = 0;
    let interval = 0;

    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1;
        setOutput(text.slice(0, index));
        if (index >= text.length) window.clearInterval(interval);
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [text, speed, delay]);

  return output;
}
