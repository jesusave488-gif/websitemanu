"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import { Phone } from "./Mockups";
import s from "./rdv.module.css";

type Step = { title: string; text: string; shot: Shot };

/**
 * Section phare : sur ordinateur, un téléphone reste fixe pendant que les 4 étapes défilent ;
 * l'écran change en fondu à chaque étape. Sur mobile (ou sans JavaScript), chaque étape
 * s'affiche avec sa propre capture, l'une sous l'autre.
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

  return (
    <div className={s.sticky}>
      <div className={s.stickyPhone} aria-hidden="true">
        <div className={s.phone}>
          <div className={s.screen}>
            {steps.map((step, i) => (
              <Image
                key={step.title}
                src={step.shot.src}
                alt=""
                fill
                sizes="360px"
                className={`${s.screenImg} ${s.fade} ${i === active ? s.fadeOn : ""}`}
              />
            ))}
            <span className={s.island} />
          </div>
        </div>
      </div>

      <ol className={s.stickySteps}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`${s.stickyStep} ${i === active ? s.stepOn : ""}`}
          >
            <span className={s.stepNum}>{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {/* Capture visible sur mobile, à la place du téléphone fixe. */}
            <Phone shot={step.shot} locale={locale} sizes="(max-width: 900px) 70vw, 1px" className={s.stepPhone} />
          </li>
        ))}
      </ol>
    </div>
  );
}
