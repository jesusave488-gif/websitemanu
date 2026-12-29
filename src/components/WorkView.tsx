"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import Tone from "./Tone";

export type WorkItem = {
  slug: string;
  name: string;
  type: string;
  result: string;
  /** "" si l'image n'existe pas encore : un emplacement neutre s'affiche. */
  cover: string;
  alt: string;
  href?: string;
  year?: string;
  countries?: string;
};

type WorkViewProps = { items: WorkItem[]; dict: Dictionary["realisations"] };

function Cover({ item, sizes }: { item: WorkItem; sizes: string }) {
  return item.cover ? (
    <Image src={item.cover} alt={item.alt} fill sizes={sizes} />
  ) : (
    <span className="ph" aria-hidden="true">{item.name}</span>
  );
}

/** Lien si le projet a une page, sinon simple bloc (pas de faux lien). */
function MaybeLink({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** Ligne de l'index : numéro, nom, catégorie, résultat, flèche ; vignette inclinée au survol. */
function Row({ item, n }: { item: WorkItem; n: number }) {
  return (
    <li>
      <MaybeLink href={item.href} className={`work-row${item.href ? " is-link" : ""}`}>
        <span className="n">{String(n).padStart(2, "0")}</span>
        <span className="nm">{item.name}</span>
        <span className="ty">{item.type}</span>
        <span className="rs">{item.result}</span>
        <span className="go" aria-hidden="true">{item.href ? "↗" : null}</span>
        {item.cover ? (
          <span className="thumb" aria-hidden="true">
            <Image src={item.cover} alt="" fill sizes="160px" />
          </span>
        ) : null}
      </MaybeLink>
    </li>
  );
}

/**
 * (01) Réalisations. Deux affichages, au choix :
 * - Grille : la carte à la une, deux grandes cartes images, puis « Plus de projets » en liste ;
 * - Liste : tous les projets en lignes, comme l'index.
 */
export default function WorkView({ items, dict }: WorkViewProps) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [featured, ...others] = items;
  const big = others.slice(0, 2);
  const rest = others.slice(2);

  return (
    <section className="work sec" id="realisations">
      <div className="wrap">
        <div className="work-head">
          <p className="k"><b>(01)</b><span>{dict.label}</span></p>
          <div className="work-title">
            <div>
              <h2 className="h-xl"><Tone parts={dict.title} /></h2>
              <p className="sub">{dict.subtitle}</p>
            </div>
            <div className="toggle" role="group" aria-label={dict.viewLabel}>
              <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>{dict.grid}</button>
              <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{dict.list}</button>
            </div>
          </div>
        </div>

        {view === "grid" ? (
          <>
            {featured ? (
              <MaybeLink href={featured.href} className="feat">
                <div className="feat-text">
                  <p className="pills">
                    <span className="pill on">{dict.isNew}</span>
                    {featured.href ? <span className="pill">{dict.caseTag}</span> : null}
                  </p>
                  <h3>{featured.name}</h3>
                  <p className="desc">{featured.type}. {featured.result}.</p>
                  <dl>
                    <div><dt>{dict.role}</dt><dd>{dict.featuredRole}</dd></div>
                    {featured.year ? <div><dt>{dict.year}</dt><dd>{featured.year}</dd></div> : null}
                    {featured.countries ? <div><dt>{dict.countries}</dt><dd>{featured.countries}</dd></div> : null}
                  </dl>
                  {featured.href ? (
                    <span className="btn mist">
                      <span>{dict.caseStudy}</span>
                      <span className="ic" aria-hidden="true">↗</span>
                    </span>
                  ) : null}
                </div>
                <div className="feat-img">
                  {featured.cover ? <Image src={featured.cover} alt={featured.alt} fill sizes="(max-width: 900px) 92vw, 720px" /> : null}
                  <p className="hand" aria-hidden="true">{dict.featuredNote}</p>
                </div>
              </MaybeLink>
            ) : null}

            <ul className="big-cards">
              {big.map((item) => (
                <li key={item.slug}>
                  <MaybeLink href={item.href} className="card">
                    <div className="img">
                      <Cover item={item} sizes="(max-width: 900px) 92vw, 55vw" />
                      <span className="badge">{item.result}</span>
                    </div>
                    <div className="cap">
                      <h3>{item.name}</h3>
                      <p>{item.type}</p>
                    </div>
                  </MaybeLink>
                </li>
              ))}
            </ul>

            {rest.length ? (
              <div className="more">
                <p className="k">{dict.more}</p>
                <ul className="work-list">
                  {rest.map((item, i) => (
                    <Row key={item.slug} item={item} n={i + 4} />
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        ) : (
          <ul className="work-list all">
            {items.map((item, i) => (
              <Row key={item.slug} item={item} n={i + 1} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
