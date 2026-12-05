import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import { phone } from "@/content/rdvPhone";
import s from "./rdv.module.css";

type MockupProps = {
  shot: Shot;
  locale: Locale;
  /** Largeur d'affichage, pour charger la bonne taille d'image. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Mockup fourni (appareil + écran + ombre, fond transparent), affiché tel quel :
 * ratio natif, `object-fit: contain`, aucun recadrage ni transformation.
 */
export function Mockup({ shot, locale, sizes, priority = false, className }: MockupProps) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt[locale]}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
      className={`${s.mockup} ${className ?? ""}`}
    />
  );
}

type LivePhoneProps = {
  shot: Shot;
  /** Texte alternatif ; "" si l'écran est décoratif (déjà décrit ailleurs). */
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Le contenu défile tout seul (haut → bas → haut) ; sinon il reste en haut. */
  live?: boolean;
  /** Décalage du défilement, pour que plusieurs téléphones ne bougent pas ensemble. */
  delay?: number;
  className?: string;
};

/**
 * iPhone « vivant » : la coque vide, la barre d'état alignée sur la Dynamic Island,
 * et l'écran complet de l'app qui défile lentement dans la fenêtre. Pause au survol ;
 * aucun mouvement si l'utilisateur a demandé moins d'animations.
 */
export function LivePhone({ shot, alt, sizes, priority = false, live = true, delay = 0, className }: LivePhoneProps) {
  const { frame, screen, status, screenPt } = phone;
  const windowPt = screenPt.height - screenPt.contentTop;
  const contentPt = (shot.height / shot.width) * screenPt.width;
  const travel = Math.max(0, contentPt - windowPt);
  // Décalage en % de la hauteur de l'image elle-même ; durée selon la distance (≈ 40 pt/s à la descente).
  const shift = (travel / contentPt) * 100;
  const duration = Math.max(14, travel / 40 / 0.38);
  const pct = (v: number) => `${(v / screenPt.height) * 100}%`;

  return (
    <div className={`${s.livePhone} ${className ?? ""}`} style={{ aspectRatio: `${frame.width} / ${frame.height}` }}>
      <div
        className={s.liveScreen}
        style={{ left: `${screen.left}%`, top: `${screen.top}%`, width: `${screen.width}%`, height: `${screen.height}%` }}
      >
        <Image src={status.src} alt="" width={status.width} height={status.height} sizes={sizes} className={s.liveStatus} style={{ top: pct(screenPt.statusTop) }} />
        <div className={s.liveWindow} style={{ top: pct(screenPt.contentTop) }}>
          <Image
            src={shot.src}
            alt={alt}
            width={shot.width}
            height={shot.height}
            sizes={sizes}
            priority={priority}
            className={`${s.liveContent} ${live && travel > 8 ? s.liveOn : ""}`}
            style={{ "--shift": `-${shift.toFixed(2)}%`, "--dur": `${duration.toFixed(1)}s`, "--delay": `${delay}s` } as React.CSSProperties}
          />
        </div>
      </div>
      <Image src={frame.src} alt="" width={frame.width} height={frame.height} sizes={sizes} priority={priority} className={s.liveFrame} />
    </div>
  );
}
