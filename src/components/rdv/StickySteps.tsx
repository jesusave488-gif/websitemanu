"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import { LivePhone } from "./Mockups";
import s from "./rdv.module.css";

type Step = { title: string; text: string; shot: Shot };

/**
 * Le rendez-vous en 4 étapes : sur ordinateur, le texte défile à gauche et un grand iPhone
 * reste fixe à droite ; son écran change en fondu croisé à chaque étape, et seul l'écran
 * actif défile. Sur mobile (ou sans JavaScript), chaque étape s'affiche avec son propre iPhone.
 */
export default function StickySteps({ steps, locale }: { steps: Step[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // Étape active = celle dont le texte est le plus proche du centre de l'écran :
  // l'écran du téléphone change pile quand le texte de l'étape arrive au milieu.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      refs.current.forEach((el, i) => {
        const box = el?.querySelector("[data-step-text]")?.getBoundingClientRect();
        if (!box) return;
        const d = Math.abs(box.top + box.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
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
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={s.sticky}>
      <ol className={s.stickyText}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`${s.stickyStep} ${i === active ? s.stepOn : ""}`}
          >
            <div data-step-text>
              <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            {/* Sur mobile : l'iPhone de l'étape, à la place du téléphone fixe. */}
            <LivePhone shot={step.shot} alt={step.shot.alt[locale]} sizes="(max-width: 900px) 70vw, 1px" live={i === active} className={s.stepPhone} />
          </li>
        ))}
      </ol>

      <div className={s.stickyAside} aria-hidden="true">
        <div className={s.stickyStage}>
          {steps.map((step, i) => (
            <LivePhone
              key={step.title}
              shot={step.shot}
              alt=""
              sizes="(max-width: 900px) 1px, 380px"
              live={i === active}
              className={`${s.stageImg} ${i === active ? s.stageOn : ""}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
