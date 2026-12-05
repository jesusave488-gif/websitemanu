import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
import s from "./rdv.module.css";

type PhoneProps = {
  shot: Shot;
  locale: Locale;
  /** Largeur d'affichage, pour le chargement de la bonne taille d'image. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Téléphone : cadre, îlot et ombre en CSS ; la capture (non retouchée) remplit l'écran,
 * cadrée sur le haut. Toutes les instances ont le même ratio d'écran (390 × 844).
 */
export function Phone({ shot, locale, sizes, priority = false, className }: PhoneProps) {
  return (
    <div className={`${s.phone} ${className ?? ""}`}>
      <div className={s.screen}>
        <Image src={shot.src} alt={shot.alt[locale]} fill sizes={sizes} priority={priority} className={s.screenImg} />
        <span className={s.island} aria-hidden="true" />
      </div>
    </div>
  );
}

type LaptopProps = { shot: Shot; locale: Locale; sizes: string; className?: string };

/** Ordinateur portable : écran à bord fin et socle, en CSS. */
export function Laptop({ shot, locale, sizes, className }: LaptopProps) {
  return (
    <div className={`${s.laptop} ${className ?? ""}`}>
      <div className={s.lid}>
        <Image src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes={sizes} className={s.lidImg} />
      </div>
      <div className={s.base} aria-hidden="true" />
    </div>
  );
}

/** Fenêtre de navigateur légère, pour les captures plus petites du studio. */
export function Browser({ shot, locale, sizes }: LaptopProps) {
  return (
    <div className={s.browser}>
      <div className={s.bar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Image src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes={sizes} />
    </div>
  );
}
