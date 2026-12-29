/**
 * useBodyLock — bloquea el scroll del documento sin saltos de layout.
 * Se usa en el drawer móvil y en los modales.
 */
import { useEffect } from "react";

export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [locked]);
}
