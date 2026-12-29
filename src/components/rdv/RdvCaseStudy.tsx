import Image from "next/image";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import type { Locale } from "@/i18n/config";
import { PROTOTYPE_URL, rdvDict, shots, video, type ShotKey } from "@/content/rdv";
import { realisations } from "@/content/realisations";
import Tone from "@/components/Tone";
import { LivePhone, Mockup } from "./Mockups";
import CaseNav from "./CaseNav";
import StickySteps from "./StickySteps";
import StudioTabs from "./StudioTabs";
import VideoPlayer from "./VideoPlayer";
import s from "./rdv.module.css";

// Serif italique pour les versets et les citations.
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"], variable: "--rdv-serif", display: "swap", preload: false });

const shotOf = (key: string) => shots[key as ShotKey];

function TryButton({ label, light = false }: { label: string; light?: boolean }) {
  if (!PROTOTYPE_URL) return null;
  return (
    <a className={`${s.cta} ${light ? s.ctaLight : ""}`} href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <span className={s.ctaIc} aria-hidden="true">↗</span>
    </a>
  );
}

/**
 * Héros : le téléphone (écran Aujourd'hui) au centre, et 4 éléments de l'interface qui « sortent » de l'écran
 * et flottent doucement. Reconstruits en HTML d'après les écrans du prototype (contenu de démonstration, en français
 * comme dans l'app) ; décoratifs, décrits par l'étiquette de la figure.
 */
function HeroVisual({ locale }: { locale: Locale }) {
  const t = rdvDict[locale];
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  return (
    <figure className={s.heroArt} role="img" aria-label={t.hero.visualLabel}>
      <div className={s.heroPhone}>
        <LivePhone shot={shots.aujourdhui} alt="" sizes="(max-width: 900px) 62vw, 290px" priority />
      </div>
      <div aria-hidden="true">
        <div className={`${s.float} ${s.fJeunes}`}>
          <span className={s.globe} />
          <span className={s.dotLive} />
          14 850 jeunes ce matin (14 pays)
        </div>
        <div className={`${s.float} ${s.fSerie}`}>
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2c1 3.5-2.5 5.2-2.5 9 0 1.4.8 2.5 2 2.5s2-1 2-2.2c2 1.2 3.5 3.3 3.5 5.7a7 7 0 0 1-14 0C3 11 9.5 8.5 12 2z" fill="#FF8A00" /></svg>
          8 jours d&apos;affilée
        </div>
        <div className={`${s.float} ${s.fLivre}`}>
          <div className={s.bookRow}>
            <Image src={shots.book.src} alt="" width={shots.book.width} height={shots.book.height} sizes="64px" />
            <div>
              <p className={s.bookTitle}>Termine ta méditation dans RDV The Book</p>
              <p className={s.bookText}>Lis maintenant le commentaire du jour : <b>« La joie dans la souffrance »</b> et <b>« Porter sa croix »</b>.</p>
            </div>
          </div>
          <p className={s.bookAsk}>As-tu lu le commentaire ?</p>
          <p className={s.bookBtns}><span>✓ Oui, je l&apos;ai lu</span><span>Pas encore le livre</span></p>
        </div>
        <div className={`${s.float} ${s.fSemaine}`}>
          <p>Ta semaine</p>
          <ol>
            {days.map((d, i) => (
              <li key={d} className={i < 4 ? s.dayDone : i === 4 ? s.dayToday : undefined}>
                <span>{d}</span>
                <i>{i < 4 ? "✓" : ""}</i>
              </li>
            ))}
          </ol>
        </div>
        <p className={`hand ${s.hand} ${s.nBook}`}>{t.hero.notes.book}</p>
        <p className={`hand ${s.hand} ${s.nStreak}`}>{t.hero.notes.streak}</p>
        <p className={`hand ${s.hand} ${s.nWeek}`}>{t.hero.notes.week}</p>
      </div>
    </figure>
  );
}

/** Étude de cas RDV The App (maquette refonte-v2-kiki/etude-rdv.html). */
export default function RdvCaseStudy({ locale }: { locale: Locale }) {
  const t = rdvDict[locale];
  const home = `/${locale}`;
  const zeyhii = realisations.find((r) => r.slug === "zeyhii");
  const doneN = t.next.done.length;
  const todoN = t.next.todo.length;

  return (
    <article className={`${s.page} ${serif.variable}`}>
      {/* 1. Héros */}
      <header className={s.hero}>
        <div className={`${s.container} ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Link className={s.back} href={`${home}#realisations`}>{t.back}</Link>
            <p className={s.kicker}>{t.hero.kicker}</p>
            <p className={s.name}>{t.hero.name}</p>
            <h1 className={s.h1}><Tone parts={t.hero.title} /></h1>
            <p className={s.lead}>{t.hero.lead}</p>
            <div className={s.actions}>
              <TryButton label={t.hero.cta} />
              <a className={s.ghost} href="#rendezvous">{t.hero.secondary}</a>
            </div>
          </div>
          <HeroVisual locale={locale} />
        </div>
        <div className={s.container}>
          <dl className={s.facts}>
            {t.hero.facts.map((f, i) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {i === t.hero.facts.length - 1 ? <span className={s.live} aria-hidden="true" /> : null}
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className={s.demo}>{t.demo}</p>
        </div>
      </header>

      {/* Sommaire collant */}
      <CaseNav items={t.toc.items} label={t.toc.label} />

      {/* 2. Contexte et enjeu */}
      <section id="contexte" className={s.section} aria-labelledby="rdv-context">
        <div className={s.container}>
          <div className={s.contextGrid}>
            <div className="rv">
              <p className={s.label}>{t.context.label}</p>
              <h2 id="rdv-context" className={s.h2}><Tone parts={t.context.title} /></h2>
              <p className={s.intro}>{t.context.paragraphs[0]}</p>
              {t.context.paragraphs.slice(1).map((p) => (
                <p key={p} className={s.body}>{p}</p>
              ))}
            </div>
            <div className={`${s.photoWrap} rv d1`}>
              <div className={s.photo}>
                <Image src={shots.jeunes.src} alt={shots.jeunes.alt[locale]} fill sizes="(max-width: 900px) 92vw, 40vw" />
              </div>
              <p className={`hand ${s.hand} ${s.photoNote}`} aria-hidden="true">{t.context.photoNote}</p>
            </div>
          </div>
          <p className={`${s.label} ${s.figLabel}`}>{t.context.figuresLabel}</p>
          <ul className={s.figures}>
            {t.context.figures.map((f, i) => (
              <li key={f.label} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
                <strong>
                  {f.value}
                  <small> {f.unit}</small>
                </strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Le rendez-vous en 4 étapes */}
      <section id="rendezvous" className={`${s.section} ${s.paper}`} aria-labelledby="rdv-steps">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.steps.label}</p>
              <h2 id="rdv-steps" className={s.h2}><Tone parts={t.steps.title} /></h2>
            </div>
            <p className={s.body}>{t.steps.intro}</p>
          </div>
          <StickySteps
            steps={t.steps.items.map((st) => ({ ...st, shot: shotOf(st.shot) }))}
            locale={locale}
            notes={t.steps.notes}
            caption={t.steps.caption}
            showLabel={t.steps.show}
          />
        </div>
      </section>

      {/* 4. Verset du jour sur le lever de soleil */}
      <section className={s.verse} aria-label={t.verse.ref}>
        <Image src={shots.aube.src} alt="" fill sizes="100vw" className={s.verseImg} />
        <blockquote className={`${s.container} ${s.verseText} rv`}>
          <p>{t.verse.text}</p>
          <cite>{t.verse.ref}</cite>
        </blockquote>
      </section>

      {/* 5. Décisions : retenu / écarté */}
      <section id="decisions" className={s.section} aria-labelledby="rdv-decisions">
        <div className={s.container}>
          <div className="rv">
            <p className={s.label}>{t.decisions.label}</p>
            <h2 id="rdv-decisions" className={s.h2}><Tone parts={t.decisions.title} /></h2>
          </div>
          <div className={s.dTable}>
            <div className={`${s.dRow} ${s.dHead}`} aria-hidden="true">
              <span>{t.decisions.problem}</span>
              <span className={s.kept}>✓ {t.decisions.kept}</span>
              <span>✕ {t.decisions.dropped}</span>
            </div>
            {t.decisions.items.map((d) => (
              <dl key={d.title} className={`${s.dRow} rv`}>
                <div>
                  <dt className={s.dTitle}>{d.title}</dt>
                  <dd><span className={s.sr}>{t.decisions.problem} : </span>{d.problem}</dd>
                </div>
                <div className={s.dKept}>
                  <dt className={s.dMobile}>✓ {t.decisions.kept}</dt>
                  <dd>{d.kept}</dd>
                </div>
                <div className={s.dDropped}>
                  <dt className={s.dMobile}>✕ {t.decisions.dropped}</dt>
                  <dd>{d.dropped}</dd>
                </div>
              </dl>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Autour de la méditation */}
      <section id="autour" className={`${s.section} ${s.tight}`} aria-labelledby="rdv-around">
        <div className={s.container}>
          <div className={`${s.headRow} rv`}>
            <div>
              <p className={s.label}>{t.around.label}</p>
              <h2 id="rdv-around" className={s.h2}><Tone parts={t.around.title} /></h2>
            </div>
            <p className={s.demo}>{t.demo}</p>
          </div>
          <div className={`${s.wideVisual} rv`}>
            <Mockup shot={shots.autour4} locale={locale} sizes="(max-width: 1280px) 96vw, 1240px" />
          </div>
          <ul className={s.aroundList}>
            {t.around.items.map((item, i) => (
              <li key={item.lead} className={`rv${i ? ` d${Math.min(i, 3)}` : ""}`}>
                <strong>{item.lead}</strong> {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Vidéo de présentation */}
      <section className={`${s.section} ${s.paper}`} aria-labelledby="rdv-video">
        <div className={s.container}>
          <VideoPlayer src={video.src} poster={video.poster} frame={video.frame} screen={video.screen} labels={t.video}>
            <p className={s.label}>{t.video.label}</p>
            <h2 id="rdv-video" className={s.h2}><Tone parts={t.video.title} /></h2>
            <p className={s.body}>{t.video.caption}</p>
          </VideoPlayer>
        </div>
      </section>

      {/* 8. Le studio (section sombre) */}
      <section id="studio" className={`${s.section} ${s.night} dark`} aria-labelledby="rdv-studio">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.studio.label}</p>
              <h2 id="rdv-studio" className={s.h2}><Tone parts={t.studio.title} /></h2>
            </div>
            <p className={s.body}>{t.studio.intro}</p>
          </div>
          <div className="rv">
            <StudioTabs items={t.studio.items.map((m) => ({ ...m, shot: shotOf(m.shot) }))} locale={locale} label={t.studio.label} note={t.studio.note} />
          </div>
          <div className={s.studioCards}>
            {t.studio.cards.map((c, i) => (
              <figure key={c.title} className={`${s.studioCard} rv${i ? " d1" : ""}`}>
                <div className={s.studioImg}>
                  <Image src={shotOf(c.shot).src} alt={shotOf(c.shot).alt[locale]} fill sizes="(max-width: 900px) 92vw, 600px" />
                </div>
                <figcaption>
                  <strong>{c.title}</strong>
                  {c.text}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className={s.demo}>{t.demo}</p>
        </div>
      </section>

      {/* 9. Identité et système */}
      <section id="identite" className={s.section} aria-labelledby="rdv-identity">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.identity.label}</p>
              <h2 id="rdv-identity" className={s.h2}><Tone parts={t.identity.title} /></h2>
            </div>
            <p className={s.body}>{t.identity.text}</p>
          </div>

          <h3 className={s.srOnly}>{t.identity.colorsLabel}</h3>
          {/* Couleurs de l'app (contenu de l'étude de cas, pas celles du site). */}
          <ul className={`${s.bands} rv`}>
            {t.identity.colors.map((c, i) => (
              <li key={c.hex} className={s[`band${i}`]} style={{ background: c.hex }}>
                <strong>{c.name}</strong>
                <span>{c.role} · {c.hex}</span>
              </li>
            ))}
          </ul>

          <h3 className={s.srOnly}>{t.identity.typeLabel}</h3>
          <div className={s.typeGrid}>
            <div className={`${s.typeCard} rv`}>
              <p className={s.typeSans} aria-hidden="true">Aa</p>
              <p className={s.typeRole}><strong>Inter</strong>{t.identity.typeSans}</p>
            </div>
            <div className={`${s.typeCard} rv d1`}>
              <p className={s.typeSerif}>{t.verse.text}</p>
              <p className={s.typeRole}><strong>Serif</strong>{t.identity.typeSerif}</p>
            </div>
          </div>

          <h3 className={`${s.label} ${s.compLabel}`}>{t.identity.componentsLabel}</h3>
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

      {/* 10. Parcours du projet */}
      <section id="parcours" className={`${s.section} ${s.paper}`} aria-labelledby="rdv-process">
        <div className={s.container}>
          <div className="rv">
            <p className={s.label}>{t.process.label}</p>
            <h2 id="rdv-process" className={s.h2}><Tone parts={t.process.title} /></h2>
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
      <section id="resultats" className={`${s.section} ${s.night} dark`} aria-labelledby="rdv-next">
        <div className={s.container}>
          <div className={`${s.split} rv`}>
            <div>
              <p className={s.label}>{t.next.label}</p>
              <h2 id="rdv-next" className={s.h2}><Tone parts={t.next.title} /></h2>
            </div>
            <div>
              <p className={s.status}>{t.next.status}</p>
              <div className={s.actions}>
                <TryButton label={t.hero.cta} />
              </div>
            </div>
          </div>
          <div className={`${s.meter} rv`}>
            <p>
              <span>{doneN} {t.next.doneWord}</span>
              <span>{todoN} {t.next.todoWord}</span>
            </p>
            <div aria-hidden="true">
              {Array.from({ length: doneN + todoN }, (_, i) => (
                <i key={i} className={i < doneN ? s.segOn : undefined} />
              ))}
            </div>
          </div>
          <div className={s.lists}>
            <div className={`${s.listCard} rv`}>
              <h3>{t.next.doneLabel}</h3>
              <ul className={s.done}>
                {t.next.done.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className={`${s.listCard} ${s.listTodo} rv d1`}>
              <h3>{t.next.todoLabel}</h3>
              <ul className={s.todo}>
                {t.next.todo.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Ce que ce projet m'a appris */}
      <section className={s.section} aria-labelledby="rdv-learned">
        <div className={`${s.container} ${s.learned}`}>
          <h2 id="rdv-learned" className={s.label}>{t.next.learnedLabel}</h2>
          <blockquote className="rv"><Tone parts={t.next.learned} /></blockquote>
        </div>
      </section>

      {/* 13. Projet suivant (pas encore d'étude de cas Zeyhii : le bandeau mène aux réalisations) */}
      <Link className={s.nextBand} href={`${home}#realisations`}>
        {zeyhii ? <Image src={zeyhii.cover} alt="" fill sizes="100vw" className={s.nextImg} /> : null}
        <span className={`${s.container} ${s.nextInner}`}>
          <span>
            <span className={s.nextLabel}>{t.nextProject.label} · {t.nextProject.type}</span>
            <span className={s.nextName}>{t.nextProject.name}</span>
          </span>
          <span className={s.nextArrow} aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  );
}
