import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { PROTOTYPE_URL, rdvDict, shots, video, type ShotKey } from "@/content/rdv";
import { Browser, Laptop, Phone } from "./Mockups";
import StickySteps from "./StickySteps";
import VideoPlayer from "./VideoPlayer";
import s from "./rdv.module.css";

const shotOf = (key: string) => shots[key as ShotKey];

/** Icônes fines des trois casquettes. */
const icons: Record<string, ReactNode> = {
  product: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 6.5 9.5 9 18h6l2.5-8.5z" />
      <circle cx="12" cy="11" r="1.6" />
      <path d="M12 3v6.4M9 21h6" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  ),
};

function TryButton({ label }: { label: string }) {
  if (!PROTOTYPE_URL) return null;
  return (
    <a className="btn fill" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <span className="ic" aria-hidden="true">↗</span>
    </a>
  );
}

/** Étude de cas RDV The App : ce que j'ai pensé, décidé et construit. */
export default function RdvCaseStudy({ locale }: { locale: Locale }) {
  const t = rdvDict[locale];
  const home = `/${locale}`;

  return (
    <article className={s.page}>
      {/* 1. Ouverture */}
      <header className={`${s.intro} wrap`}>
        <Link className={s.back} href={`${home}#realisations`}>
          {t.back}
        </Link>
        <p className={`k ${s.kicker}`}>{t.kicker}</p>
        <h1 className={s.title}>{t.title}</h1>
        <p className={s.lead}>{t.lead}</p>
        <div className={s.actions}>
          <TryButton label={t.tryCta} />
        </div>
        <dl className={s.facts}>
          {t.facts.map((f) => (
            <div key={f.label}>
              <dt className="k">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className={`${s.cover} dark`}>
        <div className={s.halo} aria-hidden="true" />
        <div className={s.trio}>
          <Phone shot={shots.bienvenue} locale={locale} sizes="(max-width: 640px) 32vw, 300px" priority className={s.trioSide} />
          <Phone shot={shots.medite} locale={locale} sizes="(max-width: 640px) 36vw, 340px" priority className={s.trioMain} />
          <Phone shot={shots.journal} locale={locale} sizes="(max-width: 640px) 32vw, 300px" priority className={`${s.trioSide} ${s.trioRight}`} />
        </div>
      </div>

      {/* 2. Le défi */}
      <section className={`${s.section} wrap`} aria-labelledby="rdv-defi">
        <div className={s.split}>
          <p className={`k ${s.label}`}>{t.challenge.label}</p>
          <div className="rv">
            <h2 id="rdv-defi" className={s.h2}>{t.challenge.title}</h2>
            {t.challenge.paragraphs.map((p) => (
              <p key={p} className={s.body}>{p}</p>
            ))}
          </div>
        </div>
        <ul className={`${s.figures} rv`}>
          {t.challenge.figures.map((f) => (
            <li key={f.label}>
              <strong>
                {f.value}
                <small>{f.unit}</small>
              </strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Mes trois casquettes */}
      <section className={`${s.section} ${s.tinted} wrap`} aria-labelledby="rdv-role">
        <div className={s.split}>
          <p className={`k ${s.label}`}>{t.roles.label}</p>
          <h2 id="rdv-role" className={`${s.h2} rv`}>{t.roles.title}</h2>
        </div>
        <ul className={s.roles}>
          {t.roles.items.map((r, i) => (
            <li key={r.title} className={`rv${i ? ` d${i}` : ""}`}>
              <span className={s.roleIcon} aria-hidden="true">{icons[r.icon]}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {r.extra.length ? (
                <>
                  <p className={`k ${s.extraLabel}`}>{r.extraLabel}</p>
                  <ul className={s.chips}>
                    {r.extra.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Quatre décisions clés */}
      <section className={`${s.section} wrap`} aria-labelledby="rdv-decisions">
        <div className={s.split}>
          <p className={`k ${s.label}`}>{t.decisions.label}</p>
          <h2 id="rdv-decisions" className={`${s.h2} rv`}>{t.decisions.title}</h2>
        </div>
        <ul className={s.decisions}>
          {t.decisions.items.map((d, i) => (
            <li key={d.title} className={`${s.decision} rv${i % 2 ? " d1" : ""}`}>
              <div className={s.decisionShot}>
                {d.shot ? (
                  <Image
                    src={shotOf(d.shot).src}
                    alt={shotOf(d.shot).alt[locale]}
                    width={shotOf(d.shot).width}
                    height={shotOf(d.shot).height}
                    sizes="(max-width: 760px) 90vw, 560px"
                  />
                ) : (
                  <span className={s.decisionIcon} aria-hidden="true">{icons.offline}</span>
                )}
              </div>
              <div className={s.decisionText}>
                <h3>{d.title}</h3>
                <p>
                  <span className="k">{t.decisions.why} — </span>
                  {d.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Le rendez-vous, vécu de l'intérieur */}
      <section className={`${s.section} ${s.journey} dark`} aria-labelledby="rdv-journey">
        <div className="wrap">
          <div className={s.split}>
            <p className={`k ${s.label}`}>{t.journey.label}</p>
            <div className="rv">
              <h2 id="rdv-journey" className={s.h2}>{t.journey.title}</h2>
              <p className={s.body}>{t.journey.intro}</p>
            </div>
          </div>
          <StickySteps steps={t.journey.steps.map((st) => ({ ...st, shot: shotOf(st.shot) }))} locale={locale} />
        </div>
      </section>

      <section className={`${s.section} ${s.aroundSec} wrap`} aria-labelledby="rdv-around">
        <h2 id="rdv-around" className={`${s.h3} rv`}>{t.journey.aroundTitle}</h2>
        <ul className={s.around}>
          {t.journey.around.map((a, i) => (
            <li key={a.title} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <Phone shot={shotOf(a.shot)} locale={locale} sizes="(max-width: 760px) 44vw, 240px" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
        <p className={s.note}>{t.journey.examples}</p>
      </section>

      {/* 6. Le studio web */}
      <section className={`${s.section} ${s.tinted} wrap`} aria-labelledby="rdv-studio">
        <div className={s.split}>
          <p className={`k ${s.label}`}>{t.studio.label}</p>
          <div className="rv">
            <h2 id="rdv-studio" className={s.h2}>{t.studio.title}</h2>
            <p className={s.body}>{t.studio.intro}</p>
          </div>
        </div>
        <Laptop shot={shots.calendrier} locale={locale} sizes="(max-width: 1100px) 94vw, 1100px" className="rv" />
        <div className={s.studioCols}>
          {t.studio.columns.map((c, i) => (
            <div key={c.title} className={`rv${i ? " d1" : ""}`}>
              <Browser shot={shotOf(c.shot)} locale={locale} sizes="(max-width: 760px) 94vw, 640px" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
        <ul className={s.thumbs}>
          {t.studio.thumbs.map((th, i) => (
            <li key={th.title} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
              <div className={s.thumb}>
                <Image src={shotOf(th.shot).src} alt={shotOf(th.shot).alt[locale]} fill sizes="(max-width: 760px) 46vw, 300px" />
              </div>
              <h3>{th.title}</h3>
            </li>
          ))}
        </ul>
        <p className={s.note}>{t.studio.examples}</p>
      </section>

      {/* 7. Le parcours du projet + vidéo */}
      <section className={`${s.section} wrap`} aria-labelledby="rdv-timeline">
        <div className={s.split}>
          <p className={`k ${s.label}`}>{t.timeline.label}</p>
          <h2 id="rdv-timeline" className={`${s.h2} rv`}>{t.timeline.title}</h2>
        </div>
        <ol className={`${s.timeline} rv`}>
          {t.timeline.milestones.map((m) => (
            <li key={m}>
              <span className={s.dot} aria-hidden="true" />
              <span>{m}</span>
            </li>
          ))}
        </ol>
        <div className={s.videoRow}>
          <div className="rv">
            <VideoPlayer {...video} playLabel={t.timeline.play} fallback={t.timeline.videoFallback} />
          </div>
          <div className={`${s.videoText} rv d1`}>
            <h3 className={s.h3}>{t.timeline.videoTitle}</h3>
            <p className={s.body}>{t.timeline.videoText}</p>
          </div>
        </div>
      </section>

      {/* 8. Identité */}
      <section className={`${s.identity} wrap`} aria-labelledby="rdv-identity">
        <div className={`${s.identityBand} rv`}>
          <div className={s.identityHead}>
            <h2 id="rdv-identity" className={`k ${s.label}`}>{t.identity.label}</h2>
            <p>{t.identity.text}</p>
          </div>
          <div className={s.identityLogo}>
            <Image src={shots.logo.src} alt={shots.logo.alt[locale]} width={shots.logo.width} height={shots.logo.height} sizes="200px" />
          </div>
          <ul className={s.swatches}>
            {t.identity.colors.map((c) => (
              <li key={c.hex}>
                <i style={{ background: c.hex }} />
                <span>{c.name}</span>
                <span className="k">{c.hex}</span>
              </li>
            ))}
          </ul>
          <div className={s.typeSpec}>
            <p className={s.typeInter}>Aa Inter</p>
            <p className="k">{t.identity.typeLabel}</p>
          </div>
          <div className={s.typeSpec}>
            <p className={s.typeVerse}>{t.identity.verse}</p>
            <p className="k">{t.identity.verseRef}</p>
          </div>
        </div>
      </section>

      {/* 9. La suite */}
      <section className={`${s.section} ${s.outro} dark`} aria-labelledby="rdv-next">
        <div className={`${s.split} wrap`}>
          <p className={`k ${s.label}`}>{t.next.status}</p>
          <div className="rv">
            <h2 id="rdv-next" className={s.h2}>{t.next.title}</h2>
            <p className={s.body}>{t.next.text}</p>
            <div className={s.actions}>
              <TryButton label={t.tryCta} />
            </div>
            <p className={`k ${s.learnedLabel}`}>{t.next.learnedLabel}</p>
            <p className={s.learned}>{t.next.learned}</p>
          </div>
        </div>
      </section>

      {/* 10. Projet suivant */}
      <div className="wrap">
        <div className={s.nextProject}>
          <p className="k">{t.nextProject.label}</p>
          <Link className={s.nextCard} href={`${home}#realisations`}>
            <span className={s.nextName}>
              {t.nextProject.name}
              <small>{t.nextProject.type}</small>
            </span>
            <span className={s.nextArrow} aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
