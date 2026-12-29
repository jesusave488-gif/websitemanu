"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import s from "./rdv.module.css";

type Item = { tab: string; title: string; text: string; shot: Shot };

/**
 * Le studio sur un seul grand MacBook : 3 onglets (Éditeur · Espace de l'équipe · Ligues)
 * qui changent l'écran en fondu. Navigation au clavier : flèches gauche/droite.
 */
export default function StudioTabs({ items, locale, label, note }: { items: Item[]; locale: Locale; label: string; note: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const first = items[0].shot;

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={s.studioTabs}>
      <div className={s.tabList} role="tablist" aria-label={label} onKeyDown={onKey}>
        {items.map((item, i) => (
          <button
            key={item.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`${s.tab} ${i === active ? s.tabOn : ""}`}
            onClick={() => setActive(i)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className={s.tabPanel}>
        <div className={s.macStage} style={{ aspectRatio: `${first.width} / ${first.height}` }}>
          <p className={`hand ${s.hand} ${s.studioNote}`} aria-hidden="true">{note}</p>
          {items.map((item, i) => (
            <Image
              key={item.tab}
              src={item.shot.src}
              alt={i === active ? item.shot.alt[locale] : ""}
              aria-hidden={i === active ? undefined : true}
              fill
              sizes="(max-width: 1280px) 96vw, 1240px"
              className={`${s.macImg} ${i === active ? s.macOn : ""}`}
            />
          ))}
        </div>
        <div className={s.tabText} aria-live="polite">
          <h3>
            {items[active].title}. <span>{items[active].text}</span>
          </h3>
        </div>
      </div>
    </div>
  );
}
