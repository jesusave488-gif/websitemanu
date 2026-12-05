import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Shot } from "@/content/rdv";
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
