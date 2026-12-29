"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { Dictionary } from "@/i18n";
import type { ServiceId } from "@/content/services";

type Thumb = { src: string; name: string };

type ServicesProps = {
  dict: Dictionary["services"];
  exampleAlt: string;
  items: { id: ServiceId; number: string; thumb?: Thumb }[];
};

/**
 * (02) Services, sur fond bleu nuit : l'intro et une note manuscrite à gauche,
 * les 5 services en accordéon à droite. Un seul service ouvert à la fois (le premier par défaut) ;
 * il montre sa description et une petite vignette de projet.
 */
export default function Services({ dict, exampleAlt, items }: ServicesProps) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className="services dark sec" id="services">
      <div className="wrap svc">
        <div className="svc-intro">
          <p className="k"><b>(02)</b><span>{dict.label}</span></p>
          <h2 className="h-lg">{dict.title}</h2>
          <p className="hand" aria-hidden="true">{dict.note}</p>
        </div>

        <ol className="acc">
          {items.map((item, i) => {
            const text = dict.items[item.id];
            const isOpen = i === open;
            return (
              <li key={item.id} className={isOpen ? "open" : undefined}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-b${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-p${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="n">{item.number}</span>
                    <span className="t">{text.title}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="panel" hidden={!isOpen}>
                  <p>{text.description}</p>
                  {item.thumb ? (
                    <div className="thumb">
                      <Image src={item.thumb.src} alt={`${exampleAlt} ${item.thumb.name}`} fill sizes="220px" />
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
