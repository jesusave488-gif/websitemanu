import Image from "next/image";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import type { Locale } from "@/i18n/config";
import { PROTOTYPE_URL, rdvDict, shots, video, type ShotKey } from "@/content/rdv";
import { LivePhone, Mockup } from "./Mockups";
import StickySteps from "./StickySteps";
import VideoPlayer from "./VideoPlayer";
import ReadingProgress from "./ReadingProgress";
import s from "./rdv.module.css";

// Serif italique pour les versets et les citations.
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"], variable: "--rdv-serif", display: "swap" });

const shotOf = (key: string) => shots[key as ShotKey];

function TryButton({ label, light = false }: { label: string; light?: boolean }) {
  if (!PROTOTYPE_URL) return null;
  return (
    <a className={`${s.cta} ${light ? s.ctaLight : ""}`} href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

/** Étude de cas RDV The App : chaleureuse, posée, construite autour des vrais mockups. */
export default function RdvCaseStudy({ locale }: { locale: Locale }) {
  const t = rdvDict[locale];
  const home = `/${locale}`;

  return (
    <article className={`${s.page} ${serif.variable}`}>
      <ReadingProgress label={t.progress} />

      {/* 1. Hero */}
      <header className={`${s.hero} ${s.warm}`}>
        <div className={`${s.container} ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Link className={s.back} href={`${home}#realisations`}>{t.back}</Link>
            <p className={s.kicker}>{t.hero.kicker}</p>
            <p className={s.name}>{t.hero.name}</p>
            <h1 className={s.h1}>{t.hero.title}</h1>
            <p className={s.lead}>{t.hero.lead}</p>
            <div className={s.actions}>
              <TryButton label={t.hero.cta} />
            </div>
            <dl className={s.facts}>
              {t.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className={s.heroVisual}>
            {/* Trois iPhone dont l'écran défile : Médite, Aujourd'hui au centre, Journal. */}
            <div className={s.trio} role="img" aria-label={shots.heroTrio.alt[locale]}>
              <LivePhone shot={shots.medite} alt="" sizes="(max-width: 900px) 28vw, 240px" delay={3} className={s.trioSide} />
              <LivePhone shot={shots.aujourdhui} alt="" sizes="(max-width: 900px) 34vw, 290px" priority className={s.trioMain} />
              <LivePhone shot={shots.journal} alt="" sizes="(max-width: 900px) 28vw, 240px" delay={6} className={s.trioSide} />
            </div>
            <figcaption className={s.demo}>{t.demo}</figcaption>
          </figure>
        </div>
      </header>

      {/* 2. Contexte et enjeu */}
      <section className={`${s.section} ${s.light}`} aria-labelledby="rdv-context">
        <div className={`${s.container} ${s.contextGrid}`}>
          <div className="rv">
            <p className={s.label}>{t.context.label}</p>
            <h2 id="rdv-context" className={s.h2}>{t.context.title}</h2>
            {t.context.paragraphs.map((p) => (
              <p key={p} className={s.body}>{p}</p>
            ))}
          </div>
          <div className={`${s.photo} ${s.photoPortrait} rv d1`}>
            <Image src={shots.jeunes.src} alt={shots.jeunes.alt[locale]} fill sizes="(max-width: 900px) 92vw, 40vw" />
          </div>
        </div>
        <ul className={`${s.container} ${s.figures}`}>
          {t.context.figures.map((f, i) => (
            <li key={f.label} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <strong>
                {f.value}
                <small>{f.unit}</small>
              </strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Le rendez-vous en 4 étapes */}
      <section className={`${s.section} ${s.warm}`} aria-labelledby="rdv-steps">
        <div className={s.container}>
          <div className={`${s.sectionHead} rv`}>
            <p className={s.label}>{t.steps.label}</p>
            <h2 id="rdv-steps" className={s.h2}>{t.steps.title}</h2>
            <p className={s.body}>{t.steps.intro}</p>
          </div>
          <figure className={`${s.wideVisual} rv`}>
            <Mockup shot={shots.etapes4} locale={locale} sizes="(max-width: 1280px) 96vw, 1240px" />
            <figcaption className={s.demo}>{t.demo}</figcaption>
          </figure>
          <StickySteps steps={t.steps.items.map((st) => ({ ...st, shot: shotOf(st.shot) }))} locale={locale} />
        </div>
      </section>

      {/* 4. Citation sur photo plein cadre */}
      <section className={s.verse} aria-label={t.verse.ref}>
        <Image src={shots.aube.src} alt="" fill sizes="100vw" className={s.verseImg} />
        <blockquote className={`${s.container} ${s.verseText} rv`}>
          <p>{t.verse.text}</p>
          <cite>{t.verse.ref}</cite>
        </blockquote>
      </section>

      {/* 5. Mes décisions */}
      <section className={`${s.section} ${s.light}`} aria-labelledby="rdv-decisions">
        <div className={s.container}>
          <div className={`${s.sectionHead} rv`}>
            <p className={s.label}>{t.decisions.label}</p>
            <h2 id="rdv-decisions" className={s.h2}>{t.decisions.title}</h2>
          </div>
          <ol className={s.decisions}>
            {t.decisions.items.map((d, i) => (
              <li key={d.title} className={`${s.decision} rv${i ? ` d${i}` : ""}`}>
                <h3>{d.title}</h3>
                <dl>
                  <div>
                    <dt>{t.decisions.problem}</dt>
                    <dd>{d.problem}</dd>
                  </div>
                  <div className={s.kept}>
                    <dt>{t.decisions.kept}</dt>
                    <dd>{d.kept}</dd>
                  </div>
                  <div className={s.dropped}>
                    <dt>{t.decisions.dropped}</dt>
                    <dd>{d.dropped}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Autour de la méditation */}
      <section className={`${s.section} ${s.warm}`} aria-labelledby="rdv-around">
        <div className={s.container}>
          <div className={`${s.sectionHead} rv`}>
            <p className={s.label}>{t.around.label}</p>
            <h2 id="rdv-around" className={s.h2}>{t.around.title}</h2>
          </div>
          <figure className={`${s.wideVisual} rv`}>
            <Mockup shot={shots.autour4} locale={locale} sizes="(max-width: 1280px) 96vw, 1240px" />
            <figcaption className={s.demo}>{t.demo}</figcaption>
          </figure>
          <ul className={s.aroundList}>
            {t.around.items.map((item, i) => (
              <li key={item} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. La vidéo dans un vrai iPhone */}
      <section className={`${s.section} ${s.light}`} aria-labelledby="rdv-video">
        <div className={`${s.container} ${s.videoSection}`}>
          <div className={`${s.sectionHead} ${s.center} rv`}>
            <p className={s.label}>{t.video.label}</p>
            <h2 id="rdv-video" className={s.h2}>{t.video.title}</h2>
          </div>
          <div className="rv">
            <VideoPlayer src={video.src} poster={video.poster} frame={video.frame} screen={video.screen} labels={t.video} />
          </div>
          <p className={s.videoCaption}>{t.video.caption}</p>
        </div>
      </section>

      {/* 8. Le studio (section sombre) */}
      <section className={`${s.section} ${s.night} dark`} aria-labelledby="rdv-studio">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.studio.label}</p>
              <h2 id="rdv-studio" className={s.h2}>{t.studio.title}</h2>
            </div>
            <p className={s.body}>{t.studio.intro}</p>
          </div>
          <figure className={`${s.wideVisual} rv`}>
            <Mockup shot={shots.combo} locale={locale} sizes="(max-width: 1280px) 96vw, 1240px" />
          </figure>
          <ul className={s.macs}>
            {t.studio.items.map((m, i) => (
              <li key={m.title} className={`rv${i ? ` d${i}` : ""}`}>
                <Mockup shot={shotOf(m.shot)} locale={locale} sizes="(max-width: 900px) 92vw, 33vw" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
          <p className={s.demo}>{t.demo}</p>
        </div>
      </section>

      {/* 9. Identité et système */}
      <section className={`${s.section} ${s.warm}`} aria-labelledby="rdv-identity">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.identity.label}</p>
              <h2 id="rdv-identity" className={s.h2}>{t.identity.title}</h2>
            </div>
            <p className={s.body}>{t.identity.text}</p>
          </div>

          <h3 className={`${s.h3} rv`}>{t.identity.colorsLabel}</h3>
          <ul className={s.swatches}>
            {t.identity.colors.map((c, i) => (
              <li key={c.hex} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
                <i style={{ background: c.hex }} />
                <strong>{c.name}</strong>
                <span>{c.role}</span>
                <code>{c.hex}</code>
              </li>
            ))}
          </ul>

          <h3 className={`${s.h3} rv`}>{t.identity.typeLabel}</h3>
          <div className={s.typeGrid}>
            <div className={`${s.typeCard} rv`}>
              <p className={s.typeSans}>Aa</p>
              <p className={s.typeName}>Inter</p>
              <p className={s.typeRole}>{t.identity.typeSans}</p>
            </div>
            <div className={`${s.typeCard} rv d1`}>
              <p className={s.typeSerif}>{t.verse.text}</p>
              <p className={s.typeRole}>{t.identity.typeSerif}</p>
            </div>
          </div>

          <h3 className={`${s.h3} rv`}>{t.identity.componentsLabel}</h3>
          <ul className={s.components}>
            {t.identity.components.map((c, i) => (
              <li key={c.title} className={`rv${i ? ` d${i}` : ""}`}>
                <div className={s.componentShot}>
                  <Image src={shotOf(c.shot).src} alt={shotOf(c.shot).alt[locale]} width={shotOf(c.shot).width} height={shotOf(c.shot).height} sizes="(max-width: 900px) 92vw, 30vw" />
                </div>
                <p>{c.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Process et timeline */}
      <section className={`${s.section} ${s.light}`} aria-labelledby="rdv-process">
        <div className={s.container}>
          <div className={`${s.sectionHead} rv`}>
            <p className={s.label}>{t.process.label}</p>
            <h2 id="rdv-process" className={s.h2}>{t.process.title}</h2>
          </div>
          <ol className={s.timeline}>
            {t.process.milestones.map((m, i) => (
              <li key={m.title} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
                <span className={s.dot} aria-hidden="true" />
                {m.date ? <p className={s.date}>{m.date}</p> : null}
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. Résultats et prochaines étapes */}
      <section className={`${s.section} ${s.night} dark`} aria-labelledby="rdv-next">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.next.label}</p>
              <h2 id="rdv-next" className={s.h2}>{t.next.title}</h2>
            </div>
            <div>
              <p className={s.status}>{t.next.status}</p>
              <div className={s.actions}>
                <TryButton label={t.hero.cta} light />
              </div>
            </div>
          </div>
          <div className={s.lists}>
            <div className="rv">
              <h3 className={s.h3}>{t.next.doneLabel}</h3>
              <ul className={s.done}>
                {t.next.done.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rv d1">
              <h3 className={s.h3}>{t.next.todoLabel}</h3>
              <ul className={s.todo}>
                {t.next.todo.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <figure className={`${s.learned} rv`}>
            <figcaption>{t.next.learnedLabel}</figcaption>
            <blockquote>{t.next.learned}</blockquote>
          </figure>
        </div>
      </section>

      {/* 12. Projet suivant */}
      <nav className={`${s.nextProject} ${s.warm}`} aria-label={t.nextProject.label}>
        <div className={s.container}>
          <Link className={s.nextCard} href={`${home}#realisations`}>
            <span className={s.label}>{t.nextProject.label}</span>
            <span className={s.nextName}>
              {t.nextProject.name}
              <small>{t.nextProject.type}</small>
            </span>
            <span className={s.nextArrow} aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
