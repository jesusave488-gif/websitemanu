import type { Dictionary } from "@/i18n";
import Tone from "./Tone";

/** (03) Méthode : les 4 étapes en mots géants (numéro, mot, description), puis un appel à l'action. */
export default function Method({ dict }: { dict: Dictionary["method"] }) {
  return (
    <section className="ice sec" id="methode">
      <div className="wrap">
        <div className="sec-head rv">
          <p className="k"><b>(03)</b><span>{dict.label}</span></p>
          <h2 className="h-xl"><Tone parts={dict.title} /></h2>
        </div>
        <ol className="words">
          {dict.steps.map((step, i) => (
            <li className="rv" key={step.title}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="method-cta rv">
          <p>{dict.ctaText}</p>
          <a className="btn fill" href="#contact">
            <span>{dict.ctaButton}</span>
            <span className="ic" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
