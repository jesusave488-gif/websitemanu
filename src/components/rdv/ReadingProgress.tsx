"use client";

import { useEffect, useRef } from "react";
import s from "./rdv.module.css";

/** Barre fine en haut de l'écran qui suit l'avancement de la lecture de la page. */
export default function ReadingProgress({ label }: { label: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${p})`;
        bar.current.parentElement?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={s.progress} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
      <div ref={bar} className={s.progressBar} />
    </div>
  );
}
