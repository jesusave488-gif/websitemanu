import { existsSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import type { Realisation } from "@/content/realisations";
import WorkView, { type WorkItem } from "./WorkView";

type RealisationsProps = {
  items: Realisation[];
  locale: Locale;
  dict: Dictionary["realisations"];
};

/** Vrai si l'image existe dans public/ (vérifié au moment du build). */
function hasFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

/** (01) Réalisations : prépare les données (textes dans la langue, image présente ou non), puis l'affichage. */
export default function Realisations({ items, locale, dict }: RealisationsProps) {
  const work: WorkItem[] = items.map((item) => ({
    slug: item.slug,
    name: item.name,
    type: item.type[locale],
    result: item.result[locale],
    cover: hasFile(item.cover) ? item.cover : "",
    alt: item.alt[locale],
    href: item.href ? `/${locale}/${item.href}` : undefined,
    year: item.year,
    countries: item.countries,
  }));

  return <WorkView items={work} dict={dict} />;
}
