"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import { Mockup } from "./Mockups";
import s from "./rdv.module.css";

type Step = { title: string; text: string; shot: Shot };

/**
 * Le rendez-vous en 4 étapes : sur ordinateur, le texte défile à gauche et un grand iPhone
 * reste fixe à droite ; son écran change en fondu croisé à chaque étape.
 * Sur mobile (ou sans JavaScript), chaque étape s'affiche avec son propre iPhone.
 */
export default function StickySteps({ steps, locale }: { steps: Step[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const first = steps[0].shot;

  return (
    <div className={s.sticky}>
      <ol className={s.stickyText}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`${s.stickyStep} ${i === active ? s.stepOn : ""}`}
          >
            <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {/* Sur mobile : l'iPhone de l'étape, à la place du téléphone fixe. */}
            <Mockup shot={step.shot} locale={locale} sizes="(max-width: 900px) 80vw, 1px" className={s.stepPhone} />
          </li>
        ))}
      </ol>

      <div className={s.stickyAside} aria-hidden="true">
        <div className={s.stickyStage} style={{ aspectRatio: `${first.width} / ${first.height}` }}>
          {steps.map((step, i) => (
            <Image
              key={step.title}
              src={step.shot.src}
              alt=""
              fill
              sizes="(max-width: 900px) 1px, 420px"
              className={`${s.stageImg} ${i === active ? s.stageOn : ""}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
