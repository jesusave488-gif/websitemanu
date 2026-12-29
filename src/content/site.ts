// Informations générales du site : coordonnées, réseaux, portrait, clients.

export const site = {
  name: "Emmanuel KIKI",
  year: 2026,

  email: "jemanuki@gmail.com",
  whatsapp: {
    display: "+229 01 62 55 91 41",
    // Numéro au format international sans espaces ni "+", utilisé par wa.me
    number: "2290162559141",
  },

  // À compléter : collez l'URL complète de chaque profil.
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/jesugnonkiki" },
    { label: "Behance", url: "https://www.behance.net/emmanuelkiki3" },
  ],

  // Déposez votre photo dans public/images/ puis indiquez son chemin ici,
  // par exemple "/images/portrait.png" (PNG détouré conseillé). Laissez vide pour afficher l'emplacement.
  portrait: "/images/portrait.webp",

  // Bande « Ils m'ont fait confiance » (logos qui défilent) : public/images/logos/clients/.
  clients: [
    { name: "Zeyhii", src: "/images/logos/clients/zeyhii.png", width: 681, height: 240 },
    { name: "VIP Tribe", src: "/images/logos/clients/viptribe.png", width: 323, height: 240 },
    { name: "Ayo Agency", src: "/images/logos/clients/ayo.png", width: 502, height: 240 },
    { name: "WoPAs", src: "/images/logos/clients/wopas.png", width: 391, height: 240 },
    { name: "Camp Régional", src: "/images/logos/clients/camp.png", width: 423, height: 237 },
    { name: "International Relief", src: "/images/logos/clients/ir.png", width: 820, height: 240 },
    { name: "Jeber", src: "/images/logos/clients/jeber.png", width: 803, height: 239 },
    { name: "IOID", src: "/images/logos/clients/ioid.png", width: 707, height: 240 },
  ],
};

/**
 * Brouillons (projets "upcoming", témoignages non publiés) :
 * visibles pendant le développement (`npm run dev`), masqués sur le site en ligne.
 * Pour les afficher quand même en ligne : variable d'environnement NEXT_PUBLIC_SHOW_DRAFTS=true.
 */
export const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true";

/** Lien WhatsApp avec un message pré-rempli. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** URL publique du site (utilisée pour le SEO et le sitemap). */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
