"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import { LivePhone } from "./Mockups";
import s from "./rdv.module.css";

type Step = { title: string; text: string; shot: Shot };

type StickyStepsProps = {
  steps: Step[];
  locale: Locale;
  notes: { progress: string; book: string };
  caption: string;
  showLabel: string;
};

/**
 * Le rendez-vous en 4 étapes. Sur ordinateur : un grand téléphone collant à gauche, les étapes en cartes
 * à droite ; l'étape qui arrive au centre de l'écran devient active et le téléphone affiche son écran
 * (fondu enchaîné). Dessous, 4 vignettes cliquables. Sur mobile : chaque étape est suivie de son écran.
 */
export default function StickySteps({ steps, locale, notes, caption, showLabel }: StickyStepsProps) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // Étape active = la carte la plus proche du centre de l'écran.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      refs.current.forEach((el, i) => {
        const box = el?.querySelector("[data-card]")?.getBoundingClientRect();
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

  // Vignette : amène l'étape au centre de l'écran (elle devient alors active).
  const show = (i: number) => {
    const card = refs.current[i]?.querySelector("[data-card]");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    setActive(i);
  };

  return (
    <div className={s.sticky}>
      <div className={s.stickyAside}>
        <div className={s.stage}>
          <div className={s.stagePhone} aria-hidden="true">
            {steps.map((step, i) => (
              <LivePhone
                key={step.title}
                shot={step.shot}
                alt=""
                sizes="(max-width: 900px) 1px, 300px"
                live={i === active}
                className={`${s.stageImg} ${i === active ? s.stageOn : ""}`}
              />
            ))}
          </div>
          <svg className={`${s.arrow} ${s.arrowTop}`} aria-hidden="true" viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M4 40 C 40 10, 80 8, 112 22" />
            <path d="M100 12 L 113 22 L 99 30" />
          </svg>
          <p className={`hand ${s.hand} ${s.noteProgress}`} aria-hidden="true">{notes.progress}</p>
          <svg className={`${s.arrow} ${s.arrowBottom}`} aria-hidden="true" viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M4 12 C 40 46, 80 48, 112 34" />
            <path d="M98 26 L 113 34 L 102 46" />
          </svg>
          <p className={`hand ${s.hand} ${s.noteBook}`} aria-hidden="true">{notes.book}</p>
          <p className={s.stageCaption}>{caption}</p>
        </div>
      </div>

      <div className={s.stepsCol}>
        <ol className={s.stepList}>
          {steps.map((step, i) => (
            <li
              key={step.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={s.stepItem}
            >
              <div data-card className={`${s.stepCard} ${i === active ? s.stepOn : ""}`}>
                <span className={s.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className={s.stepBar} aria-hidden="true">
                    <span style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
                  </div>
                </div>
              </div>
              {/* Sur mobile : l'écran de l'étape, juste sous sa carte. */}
              <LivePhone shot={step.shot} alt={step.shot.alt[locale]} sizes="(max-width: 900px) 70vw, 1px" live={false} className={s.stepPhone} />
            </li>
          ))}
        </ol>

        <ul className={s.thumbs}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <button type="button" onClick={() => show(i)} aria-pressed={i === active} className={i === active ? s.thumbOn : undefined}>
                <Image src={step.shot.src} alt={`${showLabel} ${i + 1} : ${step.title}`} width={step.shot.width} height={step.shot.height} sizes="140px" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
