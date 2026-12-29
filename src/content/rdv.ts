// TODO avant mise en ligne publique : remplacer les mockups Apple par des coques génériques/licenciées + accord de la Ligue
// (les coques d'appareils viennent des Apple Design Resources : usage limité à la phase de test).
import type { Locale } from "@/i18n/config";
import { phone } from "./rdvPhone";

/**
 * Étude de cas « RDV The App ».
 *
 * PROTOTYPE_URL : lien du bouton « Essayer le prototype ». À changer ici seulement
 * (en attente de l'accord de la Ligue pour le rendre public). Laisser "" masque les boutons.
 *
 * Règles de contenu : chiffres autorisés seulement 20 minutes, 4 étapes, 14 pays, 365 jours.
 * Jamais « 3 minutes ». L'app n'est pas publiée : statut « prototype ».
 */
export const PROTOTYPE_URL = "https://rdvthebook.vercel.app/application";

const BASE = "/projects/rdv-the-app";

/** Une image avec ses dimensions réelles (ratio natif, aucun recadrage). */
export type Shot = { src: string; width: number; height: number; alt: Record<Locale, string> };

const shot = (src: string, width: number, height: number, fr: string, en: string): Shot => ({
  src: `${BASE}/${src}`,
  width,
  height,
  alt: { fr, en },
});

/** Hauteur (px, largeur 780 = 390 pt @2x) du contenu de chaque écran, sous la barre d'état. */
const screenHeights = { aujourdhui: 1620, medite: 2258, journal: 3066, pause: 1878, bible: 3456, visle: 2316 };
/** Écran complet de l'app (contenu pleine hauteur, sans barre d'état), affiché dans la coque `phone`. */
const iphone = (name: keyof typeof screenHeights, fr: string, en: string) => shot(`screens/${name}.webp`, 780, screenHeights[name], fr, en);
const mac = (name: string, fr: string, en: string) => shot(`mockups/mac-${name}.webp`, 2400, 1581, fr, en);

/** Mockups fournis (fond transparent, ombre incluse) : utilisés tels quels. */
export const shots = {
  heroTrio: shot("mockups/hero-trio.webp", 2400, 1819, "Trois iPhone : l'écran Médite, l'écran Aujourd'hui au centre et le Journal de RDV The App", "Three iPhones: the Meditate screen, the Today screen in the centre and the RDV The App Journal"),
  etapes4: shot("mockups/etapes-4.webp", 2400, 1292, "Les 4 étapes du rendez-vous sur quatre iPhone : Fais une pause, Lis ta Bible, Médite, Vis-le", "The 4 steps of the meditation on four iPhones: Pause, Read your Bible, Meditate, Live it"),
  autour4: shot("mockups/autour-4.webp", 2400, 1292, "Autour de la méditation : écran de fin, Journal, Archives et Communauté", "Around the meditation: end screen, Journal, Archive and Community"),
  combo: shot("mockups/combo-studio-app.webp", 2400, 1612, "Le studio de rédaction sur un MacBook, à côté de l'app sur un iPhone", "The editorial studio on a MacBook, next to the app on an iPhone"),
  aujourdhui: iphone("aujourdhui", "Écran Aujourd'hui de RDV The App : la méditation du jour et la semaine en cours", "RDV The App Today screen: the day's meditation and the current week"),
  journal: iphone("journal", "Écran Journal de RDV The App : réflexions et versets surlignés", "RDV The App Journal screen: reflections and highlighted verses"),
  pause: iphone("pause", "Écran Fais une pause de RDV The App : une prière pour commencer et des chants à écouter", "RDV The App Pause screen: an opening prayer and songs to listen to"),
  bible: iphone("bible", "Écran Lis ta Bible de RDV The App : le passage de Colossiens à lire ou à écouter", "RDV The App Read your Bible screen: the Colossians passage to read or listen to"),
  medite: iphone("medite", "Écran Médite de RDV The App : questions d'observation sur Colossiens 1.24", "RDV The App Meditate screen: observation questions on Colossians 1.24"),
  visle: iphone("visle", "Écran Vis-le de RDV The App : deux défis du jour et une prière", "RDV The App Live it screen: two challenges for the day and a prayer"),
  macEditeur: mac("editeur", "Studio web sur MacBook : l'éditeur en 4 étapes avec aperçu en direct sur un téléphone", "Web studio on a MacBook: the 4-step editor with a live phone preview"),
  macAccueil: mac("accueil", "Studio web sur MacBook : la page d'accueil de l'équipe de rédaction", "Web studio on a MacBook: the editorial team's home page"),
  macCommunaute: mac("communaute", "Studio web sur MacBook : la modération du mur d'encouragement", "Web studio on a MacBook: moderating the encouragement wall"),
  // Photos d'ambiance (issues du projet RDV The App).
  jeunes: shot("photos/jeunes-bible.webp", 768, 1376, "Trois jeunes assis dehors, une Bible ouverte entre les mains", "Three young people sitting outside, an open Bible in their hands"),
  // TODO photo verset : remplacer par une image plus intime (Bible ouverte à la lumière du matin,
  // ou jeune de dos face au lever du soleil). Manu fournira l'image ; garder le même nom de clé.
  aube: shot("photos/lever-de-soleil.webp", 1600, 1066, "Lever de soleil sur la savane, un acacia à contre-jour", "Sunrise over the savannah, an acacia against the light"),
  book: shot("photos/rdv-the-book.webp", 289, 420, "Couverture de RDV The Book", "RDV The Book cover"),
  // Recadrages de composants (pour la section Identité).
  compEtapes: shot("details/etapes.webp", 900, 431, "Composant : l'avancement en 4 étapes en haut de chaque écran", "Component: the 4-step progress at the top of each screen"),
  compLivre: shot("details/livre.webp", 900, 600, "Composant : la carte « Termine ta méditation dans RDV The Book »", "Component: the “Termine ta méditation dans RDV The Book” card"),
  compLigue: shot("details/ligue.webp", 900, 431, "Composant : la carte de la Ligue locale avec son bouton WhatsApp", "Component: the local League card with its WhatsApp button"),
};
export type ShotKey = keyof typeof shots;

export const video = {
  src: `${BASE}/video/rdv-the-app-presentation.mp4`,
  poster: `${BASE}/video/poster.webp`,
  frame: phone.frame,
  screen: phone.screen,
};

export const ogImage = { src: `${BASE}/og.jpg`, width: 1200, height: 630 };

const fr = {
  meta: {
    title: "RDV The App — Étude de cas",
    description:
      "Un rendez-vous quotidien avec Dieu, repensé pour la jeunesse francophone : comment j'ai porté, conçu et prototypé RDV The App et son studio de rédaction pour la Ligue pour la Lecture de la Bible.",
  },
  progress: "Progression de la lecture",
  back: "← Toutes les réalisations",
  demo: "Données et visuels de démonstration",

  // Sommaire collant : id de section → libellé.
  toc: {
    label: "Sommaire de l'étude de cas",
    items: [
      { id: "contexte", label: "Contexte" },
      { id: "rendezvous", label: "Le rendez-vous" },
      { id: "decisions", label: "Décisions" },
      { id: "autour", label: "Autour" },
      { id: "studio", label: "Studio" },
      { id: "identite", label: "Identité" },
      { id: "parcours", label: "Parcours" },
      { id: "resultats", label: "Résultats" },
    ],
  },

  hero: {
    kicker: "Étude de cas · Ligue pour la Lecture de la Bible",
    name: "RDV The App",
    title: ["Un rendez-vous quotidien avec Dieu,", "repensé pour la jeunesse francophone."],
    lead: "Une application et un studio de rédaction pour vivre chaque matin, en 20 minutes environ, la méditation de RDV The Book, avec des jeunes de 14 pays.",
    cta: "Essayer le prototype",
    secondary: "Voir le parcours",
    // Notes manuscrites autour du téléphone (décoratives).
    notes: { book: "le livre reste au centre ↓", streak: "la série motive ↓", week: "↑ on voit sa semaine" },
    visualLabel: "L'écran Aujourd'hui de RDV The App, entouré de quatre éléments de l'interface : le compteur de jeunes du matin, la série de jours, la carte RDV The Book et la semaine en cours",
    facts: [
      { label: "Mon rôle", value: "Design, prototypage et front-end : Manu KIKI" },
      { label: "Développement", value: "À venir" },
      { label: "Année", value: "2026" },
      { label: "Statut", value: "Prototype" },
    ],
  },

  context: {
    label: "Contexte et enjeu",
    title: ["Un guide aimé,", "un public qui a changé."],
    paragraphs: [
      "Depuis toujours, RDV The Book accompagne les jeunes dans leur lecture quotidienne de la Bible.",
      "L'application qui le prolonge avait été pensée loin de son public réel : des jeunes d'Afrique francophone, sur smartphone, souvent avec une connexion limitée. La Ligue voulait un rendez-vous qui leur ressemble, sans remplacer le livre, et qui relie chaque jeune à la Ligue de son pays.",
    ],
    figures: [
      { value: "20", unit: "min", label: "par jour : le temps d'un rendez-vous complet, chaque matin, à son rythme" },
      { value: "4", unit: "étapes", label: "Fais une pause, Lis ta Bible, Médite, Vis-le : la méthode du livre" },
      { value: "14", unit: "pays", label: "une seule app, reliée à la Ligue de chaque pays" },
      { value: "365", unit: "jours", label: "une méditation préparée pour chaque jour de l'année, dans le studio" },
    ],
    figuresLabel: "Le rendez-vous en chiffres",
    photoNote: "sur smartphone, avec peu de data",
  },

  steps: {
    label: "Le rendez-vous en 4 étapes",
    title: ["Un écran par étape,", "une seule chose à faire."],
    intro: "Environ 20 minutes chaque matin. Chacun va à son rythme.",
    notes: { progress: "l'avancement toujours visible", book: "renvoi au livre ↓" },
    caption: "Au défilement, le téléphone suit l'étape",
    show: "Afficher l'étape",
    items: [
      { title: "Fais une pause", text: "Une prière pour commencer, et des chants à écouter avec leurs paroles.", shot: "pause" },
      { title: "Lis ta Bible", text: "Le passage du jour à lire ou à écouter, en plusieurs versions. On peut surligner un verset.", shot: "bible" },
      { title: "Médite", text: "Les questions du jour, le renvoi au commentaire dans RDV The Book, et une réponse écrite ou vocale.", shot: "medite" },
      { title: "Vis-le", text: "Deux défis concrets, une prière, et le verset du jour à partager en story ou sur WhatsApp.", shot: "visle" },
    ],
  },

  verse: {
    text: "« Je me réjouis maintenant dans mes souffrances pour vous. »",
    ref: "Colossiens 1.24 — le verset du jour, tel qu'il s'affiche dans l'app",
  },

  decisions: {
    label: "Mes décisions",
    title: ["Ce que j'ai choisi,", "et ce que j'ai écarté."],
    problem: "Le problème",
    kept: "Option retenue",
    dropped: "Option écartée",
    items: [
      {
        title: "Un parcours en 4 étapes",
        problem: "Sur un petit écran, une longue page de lecture fait perdre le fil, surtout le matin.",
        kept: "Un écran par étape, avec l'avancement visible en haut et une seule action principale.",
        dropped: "Une page unique qui défile : tout est là, mais on ne sait plus où l'on en est.",
      },
      {
        title: "Le livre reste au centre",
        problem: "L'app ne devait pas remplacer RDV The Book, que la Ligue veut garder au cœur du rendez-vous.",
        kept: "L'app renvoie au commentaire du jour dans le livre ; les réponses s'écrivent dans l'app.",
        dropped: "Tout mettre dans l'app : plus simple, mais le livre devenait inutile.",
      },
      {
        title: "Une communauté par pays",
        problem: "Un seul fil pour 14 pays serait trop large, et difficile à modérer localement.",
        kept: "Un mur par pays, un lien WhatsApp vers la Ligue nationale et une modération locale.",
        dropped: "Un fil commun à tous les pays.",
      },
    ],
  },

  around: {
    label: "Autour de la méditation",
    title: ["Ce qui fait revenir", "le lendemain."],
    items: [
      { lead: "La fin du rendez-vous", text: "célèbre la série de jours et rappelle les défis à vivre." },
      { lead: "Le journal", text: "garde les réflexions, les notes vocales et les versets surlignés." },
      { lead: "Les archives", text: "permettent de rattraper un jour manqué." },
      { lead: "La communauté", text: "relie les jeunes d'un même pays à leur Ligue." },
    ],
  },

  video: {
    label: "La vidéo de présentation",
    title: ["Le rendez-vous", "en mouvement."],
    caption: "Vidéo verticale de présentation, pensée pour être partagée sur les réseaux.",
    play: "Lire",
    pause: "Pause",
    soundOn: "Activer le son",
    soundOff: "Couper le son",
    fallback: "Votre navigateur ne peut pas lire cette vidéo.",
    note: "format story, prêt à partager →",
  },

  studio: {
    label: "Le studio",
    title: ["Derrière l'app,", "un studio pour préparer toute l'année."],
    intro: "Le calendrier des 365 jours montre ce qui est publié, programmé, à relire ou encore à écrire. L'éditeur suit les 4 étapes du rendez-vous, avec un aperçu en direct sur un téléphone.",
    items: [
      { tab: "Éditeur", title: "Écrire en voyant le résultat", text: "L'éditeur en 4 étapes et son aperçu en direct.", shot: "macEditeur" },
      { tab: "Espace de l'équipe", title: "L'espace de l'équipe", text: "Ce qui attend l'équipe de rédaction chaque jour.", shot: "macAccueil" },
      { tab: "Ligues", title: "Les Ligues nationales", text: "La modération du mur d'encouragement de chaque pays.", shot: "macCommunaute" },
    ],
    note: "aperçu en direct, comme sur le téléphone ↘",
    cards: [
      { title: "Le calendrier de l'année", text: "Publié, programmé, à relire ou à écrire.", shot: "combo" },
      { title: "La communauté", text: "L'équipe vérifie les sujets de prière que les jeunes signalent.", shot: "macCommunaute" },
    ],
  },

  identity: {
    label: "Identité et système",
    title: ["Chaleureux, jeune", "et recueilli."],
    text: "Des couleurs nettes pour les actions, des photos de lever de soleil, et une typographie qui distingue la Parole du reste du texte.",
    colorsLabel: "Couleurs",
    colors: [
      { name: "Bleu", role: "Actions", hex: "#0168FF" },
      { name: "Marine", role: "Fonds sombres", hex: "#001530" },
      { name: "Turquoise", role: "Progression", hex: "#09B4AC" },
      { name: "Série", role: "Jours d'affilée", hex: "#FF8A00" },
      { name: "Défi", role: "Défis relevés", hex: "#047857" },
    ],
    typeLabel: "Typographie",
    typeSans: "Interface et textes",
    typeSerif: "Les versets, en serif italique",
    componentsLabel: "Composants",
    components: [
      { title: "Avancement en 4 étapes", shot: "compEtapes" },
      { title: "Carte RDV The Book", shot: "compLivre" },
      { title: "Carte de la Ligue locale", shot: "compLigue" },
    ],
  },

  process: {
    label: "Le parcours du projet",
    title: ["De l'idée", "à la vidéo de présentation."],
    // date : à compléter (ex. « Sept. 2026 ») ; laissée vide, elle ne s'affiche pas.
    milestones: [
      { title: "Cadrage", text: "Vision, périmètre et public.", date: "" },
      { title: "Maquettes", text: "Parcours et écrans de l'app.", date: "" },
      { title: "Prototype codé", text: "L'app cliquable, écran par écran.", date: "" },
      { title: "Studio de rédaction", text: "Calendrier, éditeur, modération.", date: "" },
      { title: "Document technique & budget", text: "Stack, hébergement, phases.", date: "" },
      { title: "Vidéo de présentation", text: "Format vertical pour les réseaux.", date: "" },
    ],
  },

  next: {
    label: "Résultats et prochaines étapes",
    title: ["Un prototype complet,", "pas encore une app publiée."],
    doneLabel: "Ce qui est fait",
    done: [
      "Le parcours mobile complet, réel et cliquable",
      "Le studio de rédaction et l'espace des Ligues",
      "Le document de vision, le document technique et le budget",
      "La vidéo de présentation",
    ],
    todoLabel: "Ce qui reste",
    todo: [
      "Construire le serveur",
      "Tester le prototype avec des jeunes et les Ligues",
      "Publier l'application sur l'App Store et Google Play",
    ],
    status: "Prototype — publication sur l'App Store et Google Play à venir",
    // Barre segmentée : « 4 faits · 3 à venir » (nombres tirés des deux listes).
    doneWord: "faits",
    todoWord: "à venir",
    learnedLabel: "Ce que ce projet m'a appris",
    learned: ["Porter un projet de bout en bout m'a appris", "à décider tôt, à écrire avant de dessiner, et à tester vite avec un vrai prototype."],
  },

  nextProject: { label: "Projet suivant", name: "Zeyhii", type: "Identité de marque" },
};

export type RdvDict = typeof fr;

const en: RdvDict = {
  meta: {
    title: "RDV The App — Case study",
    description:
      "A daily time with God, redesigned for French-speaking young people: how I led, designed and prototyped RDV The App and its editorial studio for Scripture Union.",
  },
  progress: "Reading progress",
  back: "← All work",
  demo: "Demo data and visuals",

  toc: {
    label: "Case study contents",
    items: [
      { id: "contexte", label: "Context" },
      { id: "rendezvous", label: "The meditation" },
      { id: "decisions", label: "Decisions" },
      { id: "autour", label: "Around" },
      { id: "studio", label: "Studio" },
      { id: "identite", label: "Identity" },
      { id: "parcours", label: "Timeline" },
      { id: "resultats", label: "Results" },
    ],
  },

  hero: {
    kicker: "Case study · Scripture Union",
    name: "RDV The App",
    title: ["A daily time with God,", "redesigned for French-speaking young people."],
    lead: "An app and an editorial studio to live the RDV The Book meditation every morning, in about 20 minutes, with young people from 14 countries.",
    cta: "Try the prototype",
    secondary: "See the journey",
    notes: { book: "the book stays at the heart ↓", streak: "the streak keeps you going ↓", week: "↑ see your week at a glance" },
    visualLabel: "The RDV The App Today screen, surrounded by four interface elements: the morning counter, the day streak, the RDV The Book card and the current week",
    facts: [
      { label: "My role", value: "Design, prototyping and front-end: Manu KIKI" },
      { label: "Development", value: "To come" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Prototype" },
    ],
  },

  context: {
    label: "Context and challenge",
    title: ["A much-loved guide,", "an audience that has changed."],
    paragraphs: [
      "For years, RDV The Book has guided young people through their daily Bible reading.",
      "The app that extends it had been designed far from its real audience: young people in French-speaking Africa, on smartphones, often with limited connectivity. Scripture Union wanted a daily meditation that feels like them, without replacing the book, and that connects each young person to the League in their country.",
    ],
    figures: [
      { value: "20", unit: "min", label: "a day: the time for a full session, every morning, at your own pace" },
      { value: "4", unit: "steps", label: "Pause, Read your Bible, Reflect, Live it: the book's method" },
      { value: "14", unit: "countries", label: "one app, linked to each country's League" },
      { value: "365", unit: "days", label: "one devotion prepared for every day of the year, in the studio" },
    ],
    figuresLabel: "The daily meeting in numbers",
    photoNote: "on smartphones, with little data",
  },

  steps: {
    label: "The meditation in 4 steps",
    title: ["One screen per step,", "one thing to do."],
    intro: "About 20 minutes every morning. Everyone goes at their own pace.",
    notes: { progress: "progress always visible", book: "points back to the book ↓" },
    caption: "As you scroll, the phone follows the step",
    show: "Show step",
    items: [
      { title: "Pause", text: "An opening prayer, and songs to listen to with their lyrics.", shot: "pause" },
      { title: "Read your Bible", text: "The day's passage to read or listen to, in several versions. You can highlight a verse.", shot: "bible" },
      { title: "Meditate", text: "The day's questions, the link to the commentary in RDV The Book, and a written or voice answer.", shot: "medite" },
      { title: "Live it", text: "Two concrete challenges, a prayer, and the verse of the day to share as a story or on WhatsApp.", shot: "visle" },
    ],
  },

  verse: {
    text: "« Je me réjouis maintenant dans mes souffrances pour vous. »",
    ref: "Colossians 1.24 — the verse of the day, as shown in the app",
  },

  decisions: {
    label: "My decisions",
    title: ["What I chose,", "and what I set aside."],
    problem: "The problem",
    kept: "Chosen option",
    dropped: "Rejected option",
    items: [
      {
        title: "A 4-step journey",
        problem: "On a small screen, one long reading page makes you lose track, especially in the morning.",
        kept: "One screen per step, with visible progress at the top and a single main action.",
        dropped: "One scrolling page: everything is there, but you no longer know where you are.",
      },
      {
        title: "The book stays at the centre",
        problem: "The app was not meant to replace RDV The Book, which Scripture Union wants at the heart of the meditation.",
        kept: "The app points to the day's commentary in the book; answers are written in the app.",
        dropped: "Putting everything in the app: simpler, but it made the book pointless.",
      },
      {
        title: "One community per country",
        problem: "A single feed for 14 countries would be too broad, and hard to moderate locally.",
        kept: "One wall per country, a WhatsApp link to the national League, and local moderation.",
        dropped: "One feed shared by every country.",
      },
    ],
  },

  around: {
    label: "Around the meditation",
    title: ["What brings people back", "the next day."],
    items: [
      { lead: "The end of the meditation", text: "celebrates the day streak and recalls the challenges to live." },
      { lead: "The journal", text: "keeps reflections, voice notes and highlighted verses." },
      { lead: "The archive", text: "lets you catch up on a missed day." },
      { lead: "The community", text: "connects young people from the same country to their League." },
    ],
  },

  video: {
    label: "The presentation video",
    title: ["The meditation", "in motion."],
    caption: "Vertical presentation video, made to be shared on social media.",
    play: "Play",
    pause: "Pause",
    soundOn: "Turn sound on",
    soundOff: "Mute",
    fallback: "Your browser cannot play this video.",
    note: "story format, ready to share →",
  },

  studio: {
    label: "The studio",
    title: ["Behind the app,", "a studio to prepare the whole year."],
    intro: "The 365-day calendar shows what is published, scheduled, to review or still to write. The editor follows the 4 steps of the meditation, with a live preview on a phone.",
    items: [
      { tab: "Editor", title: "Write while seeing the result", text: "The 4-step editor and its live preview.", shot: "macEditeur" },
      { tab: "Team space", title: "The team's space", text: "What awaits the editorial team each day.", shot: "macAccueil" },
      { tab: "Leagues", title: "National Leagues", text: "Moderating each country's encouragement wall.", shot: "macCommunaute" },
    ],
    note: "live preview, just like on the phone ↘",
    cards: [
      { title: "The year's calendar", text: "Published, scheduled, to review or to write.", shot: "combo" },
      { title: "The community", text: "The team reviews the prayer requests young people report.", shot: "macCommunaute" },
    ],
  },

  identity: {
    label: "Identity and system",
    title: ["Warm, young", "and prayerful."],
    text: "Clear colours for actions, sunrise photos, and typography that sets Scripture apart from the rest of the text.",
    colorsLabel: "Colours",
    colors: [
      { name: "Blue", role: "Actions", hex: "#0168FF" },
      { name: "Navy", role: "Dark backgrounds", hex: "#001530" },
      { name: "Turquoise", role: "Progress", hex: "#09B4AC" },
      { name: "Streak", role: "Days in a row", hex: "#FF8A00" },
      { name: "Challenge", role: "Challenges met", hex: "#047857" },
    ],
    typeLabel: "Typography",
    typeSans: "Interface and text",
    typeSerif: "Verses, in italic serif",
    componentsLabel: "Components",
    components: [
      { title: "4-step progress", shot: "compEtapes" },
      { title: "RDV The Book card", shot: "compLivre" },
      { title: "Local League card", shot: "compLigue" },
    ],
  },

  process: {
    label: "Project timeline",
    title: ["From the idea", "to the presentation video."],
    milestones: [
      { title: "Framing", text: "Vision, scope and audience.", date: "" },
      { title: "Mockups", text: "Journey and app screens.", date: "" },
      { title: "Coded prototype", text: "The clickable app, screen by screen.", date: "" },
      { title: "Editorial studio", text: "Calendar, editor, moderation.", date: "" },
      { title: "Technical document & budget", text: "Stack, hosting, phases.", date: "" },
      { title: "Presentation video", text: "Vertical format for social media.", date: "" },
    ],
  },

  next: {
    label: "Results and next steps",
    title: ["A complete prototype,", "not yet a published app."],
    doneLabel: "Done",
    done: [
      "The complete mobile journey, real and clickable",
      "The editorial studio and the Leagues' space",
      "The vision document, the technical document and the budget",
      "The presentation video",
    ],
    todoLabel: "Still to do",
    todo: [
      "Build the server",
      "Test the prototype with young people and the Leagues",
      "Publish the app on the App Store and Google Play",
    ],
    status: "Prototype — App Store and Google Play release to come",
    doneWord: "done",
    todoWord: "to come",
    learnedLabel: "What this project taught me",
    learned: ["Leading a project end to end taught me", "to decide early, to write before designing, and to test quickly with a real prototype."],
  },

  nextProject: { label: "Next project", name: "Zeyhii", type: "Brand identity" },
};

export const rdvDict: Record<Locale, RdvDict> = { fr, en };
