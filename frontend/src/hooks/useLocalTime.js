/**
 * useLocalTime — hora local del visitante o de una zona concreta.
 * Se actualiza cada 30 s; no bloquea el render.
 */
import { useEffect, useState } from "react";

const FORMATTER_CACHE = new Map();

function getFormatter(timeZone) {
  if (FORMATTER_CACHE.has(timeZone)) return FORMATTER_CACHE.get(timeZone);

  const formatter = new Intl.DateTimeFormat("es-PE", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  FORMATTER_CACHE.set(timeZone, formatter);
  return formatter;
}

export function useLocalTime(timeZone = "America/Lima") {
  const [time, setTime] = useState(() => {
    try {
      return getFormatter(timeZone).format(new Date());
    } catch {
      return "--:--";
    }
  });

  useEffect(() => {
    const tick = () => {
      try {
        setTime(getFormatter(timeZone).format(new Date()));
      } catch {
        setTime("--:--");
      }
    };

    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, [timeZone]);

  return time;
}
