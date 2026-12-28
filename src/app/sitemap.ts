import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { projects } from "@/content/projects";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // L’étude de cas RDV The App a sa propre route, hors de la liste des projets.
  const pages = ["", "/projets/rdv-the-app", ...projects.filter((p) => p.status === "published").map((p) => `/projets/${p.slug}`)];

  return pages.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
