import type { Localized } from "@/i18n/config";

/**
 * Les réalisations de l'accueil (section « Réalisations »), dans l'ordre d'affichage :
 * la 1re est la carte « à la une », les 2 suivantes les grandes cartes images, les autres la liste.
 *
 * Images : couverture de chaque projet dans public/images/projets/<dossier>/cover.webp
 * (1800 × 1013 px, WebP). Tant que le fichier n'existe pas, un emplacement neutre s'affiche.
 */
export type Realisation = {
  slug: string;
  name: string;
  /** Type de travail, ex. « Identité de marque ». */
  type: Localized;
  /** Un résultat concret, ex. « +40 % d'engagement au lancement ». */
  result: Localized;
  /** Chemin de l'image depuis public/. */
  cover: string;
  /** Texte alternatif de la couverture. */
  alt: Localized;
  /** Facultatif : page d'étude de cas, sans la langue (ex. "projets/rdv-the-app"). La carte devient un lien. */
  href?: string;
  /** Carte à la une seulement : année et nombre de pays. */
  year?: string;
  countries?: string;
};

const cover = (folder: string) => `/images/projets/${folder}/cover.webp`;

export const realisations: Realisation[] = [
  {
    slug: "rdv-the-app",
    name: "RDV The App",
    type: { fr: "Application mobile & plateforme web", en: "Mobile app & web platform" },
    result: { fr: "Prototype codé, de la vision au studio de rédaction", en: "Coded prototype, from vision to editorial studio" },
    cover: "/projects/rdv-the-app/mockups/combo-studio-app.webp",
    alt: { fr: "Le studio de rédaction de RDV The App sur ordinateur, à côté de l'application sur téléphone", en: "The RDV The App editorial studio on a laptop, next to the app on a phone" },
    href: "projets/rdv-the-app",
    year: "2026",
    countries: "14",
  },
  {
    slug: "zeyhii",
    name: "Zeyhii",
    type: { fr: "Identité de marque", en: "Brand identity" },
    result: { fr: "+40 % d'engagement au lancement", en: "+40% engagement at launch" },
    cover: cover("zeyhii"),
    alt: { fr: "Campagne d'affichage Zeyhii", en: "Zeyhii poster campaign" },
  },
  {
    slug: "vip-tribe",
    name: "VIP Tribe",
    type: { fr: "Identité & déclinaisons", en: "Identity & applications" },
    result: { fr: "8 supports livrés", en: "8 deliverables" },
    cover: cover("viptribe"),
    alt: { fr: "Casquette brodée VIP Tribe", en: "Embroidered VIP Tribe cap" },
  },
  {
    slug: "ayo-agency",
    name: "Ayo Agency",
    type: { fr: "Identité & brochure", en: "Identity & brochure" },
    result: { fr: "Livrée en 3 semaines", en: "Delivered in 3 weeks" },
    cover: cover("ayo"),
    alt: { fr: "Identité et brochure Ayo Agency", en: "Ayo Agency identity and brochure" },
  },
  {
    slug: "wopas",
    name: "WoPAs",
    type: { fr: "Supports de communication", en: "Communication materials" },
    result: { fr: "+400 abonnés LinkedIn", en: "+400 LinkedIn followers" },
    cover: cover("wopas"),
    alt: { fr: "Supports de communication WoPAs", en: "WoPAs communication materials" },
  },
  {
    slug: "idri",
    name: "IDRI",
    type: { fr: "Plan stratégique & infographies", en: "Strategic plan & infographics" },
    result: { fr: "5 axes stratégiques mis en visuel", en: "5 strategic pillars visualised" },
    cover: cover("idri"),
    alt: { fr: "Plan stratégique et infographies IDRI", en: "IDRI strategic plan and infographics" },
  },
  {
    slug: "amd",
    name: "AMD",
    type: { fr: "Documents institutionnels", en: "Institutional documents" },
    result: { fr: "2 documents cadres mis en page", en: "2 framework documents laid out" },
    cover: cover("amd"),
    alt: { fr: "Documents institutionnels AMD", en: "AMD institutional documents" },
  },
];
