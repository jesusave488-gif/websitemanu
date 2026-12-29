"use client";

import { useEffect, useRef, useState } from "react";
import s from "./rdv.module.css";

type Item = { id: string; label: string };

/**
 * Sommaire collant de l'étude de cas : la section en cours est surlignée (IntersectionObserver),
 * un compteur « 01 / 08 » à droite, et une fine barre qui avance avec le défilement de la page.
 * Sur mobile, la barre défile horizontalement et garde le lien actif visible.
 */
export default function CaseNav({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  // Les ancres tiennent compte de la barre du haut ET du sommaire collant.
  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollPaddingTop = "140px";
    return () => {
      html.style.scrollPaddingTop = "";
    };
  }, []);

  // Section active : celle qui traverse la bande au milieu de l'écran.
  useEffect(() => {
    const sections = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.findIndex((it) => it.id === e.target.id);
          if (i >= 0) setActive(i);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Barre de progression : avancement dans la page.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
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

  // Mobile : garde le lien actif dans la partie visible de la barre (sans faire défiler la page).
  useEffect(() => {
    const box = list.current;
    const link = links.current[active];
    if (!box || !link || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: link.offsetLeft - box.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <nav className={s.toc} aria-label={label}>
      <div className={s.tocInner} ref={list}>
        {items.map((it, i) => (
          <a
            key={it.id}
            ref={(el) => {
              links.current[i] = el;
            }}
            href={`#${it.id}`}
            className={i === active ? s.tocOn : undefined}
            aria-current={i === active ? "true" : undefined}
          >
            {it.label}
          </a>
        ))}
        <span className={s.tocCount} aria-hidden="true">
          {pad(active + 1)} / {pad(items.length)}
        </span>
      </div>
      <div className={s.tocTrack} aria-hidden="true">
        <div ref={bar} className={s.tocBar} />
      </div>
    </nav>
  );
}
