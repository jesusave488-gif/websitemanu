import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { recognitions } from "@/content/recognitions";
import Logo from "./Logo";
import Tone from "./Tone";

/** (04) À propos : mosaïque de 4 tuiles (parcours, formations, outils, signature). */
export default function About({ dict, locale }: { dict: Dictionary["about"]; locale: Locale }) {
  return (
    <section className="about sec" id="apropos">
      <div className="wrap">
        <p className="k rv"><b>(04)</b><span>{dict.label}</span></p>
        <div className="bento">
          <div className="tile t-mist rv">
            <h2 className="h-lg"><Tone parts={dict.title} /></h2>
            <div className="txt">
              {dict.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="tile t-ice rv d1">
            <p className="k">{dict.trainings}</p>
            <ul className="table">
              {recognitions.map((r) => (
                <li className="row" key={r.id}>
                  <span>{r.category[locale]}</span>
                  <span className="org">{r.issuer}</span>
                  {/* Lien vers le certificat seulement s'il a été ajouté (voir content/recognitions.ts). */}
                  {r.certificate.src ? (
                    <a className="see" href={r.certificate.src} target="_blank" rel="noopener noreferrer">
                      {dict.certificate}
                      <span className="cert has-img" aria-hidden="true">
                        {/* eslint-disable-next-line @next/next/no-img-element -- aperçu au survol */}
                        <img src={r.certificate.src} alt="" loading="lazy" />
                      </span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div className="tile t-ink dark rv">
            <p className="k">{dict.toolsLabel}</p>
            <ul className="tools">
              {dict.tools.map((tool) => (
                <li key={tool} className={dict.toolsHighlight.includes(tool) ? "hl" : undefined}>{tool}</li>
              ))}
            </ul>
          </div>

          <div className="tile t-line rv d1">
            <Logo size={74} className="sign" />
            <p>{dict.place}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
