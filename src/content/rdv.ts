import type { Locale } from "@/i18n/config";

/**
 * Étude de cas « RDV The App ».
 *
 * PROTOTYPE_URL : lien du bouton « Essayer le prototype ». À changer ici seulement
 * (en attente de l'accord de la Ligue pour le rendre public). Laisser "" masque les boutons.
 */
export const PROTOTYPE_URL = "https://rdvthebook.vercel.app/application";

/** Dossier des images optimisées (voir tools/rdv/optimize.mjs). */
const IMG = "/projects/rdv-the-app";

/** Une image avec ses dimensions réelles (pour éviter les sauts de mise en page). */
export type Shot = { src: string; width: number; height: number; alt: Record<Locale, string> };

const shot = (src: string, width: number, height: number, fr: string, en: string): Shot => ({
  src: `${IMG}/${src}`,
  width,
  height,
  alt: { fr, en },
});

export const shots = {
  // Écrans de l'app (780 px de large ; la hauteur suit la page entière de l'écran).
  bienvenue: shot("app/bienvenue.webp", 780, 1747, "Écran d'accueil de RDV The App : « Ton rendez-vous quotidien avec Dieu »", "RDV The App welcome screen: “Ton rendez-vous quotidien avec Dieu”"),
  aujourdhui: shot("app/aujourdhui.webp", 780, 1708, "Écran Aujourd'hui : la méditation du jour et le suivi de la semaine", "Today screen: the day's meditation and the week tracker"),
  pause: shot("app/pause.webp", 780, 1966, "Étape Fais une pause : une prière pour commencer et des chants à écouter", "Pause step: an opening prayer and songs to listen to"),
  bible: shot("app/bible.webp", 780, 3544, "Étape Lis ta Bible : le passage du jour à lire ou à écouter", "Read your Bible step: the day's passage to read or listen to"),
  medite: shot("app/medite.webp", 780, 2346, "Étape Médite : les questions du jour et le renvoi à RDV The Book", "Meditate step: the day's questions and the link to RDV The Book"),
  visle: shot("app/visle.webp", 780, 2404, "Étape Vis-le : deux défis, une prière et le verset à partager", "Live it step: two challenges, a prayer and the verse to share"),
  partager: shot("app/partager.webp", 780, 1688, "Fin du rendez-vous : félicitations et série de jours", "End of the meditation: congratulations and day streak"),
  journal: shot("app/journal.webp", 780, 3154, "Journal : réflexions, notes vocales et versets surlignés", "Journal: reflections, voice notes and highlighted verses"),
  archives: shot("app/archives.webp", 780, 2782, "Archives : les méditations passées et les jours à rattraper", "Archive: past meditations and days to catch up on"),
  communaute: shot("app/communaute.webp", 780, 2064, "Communauté : la Ligue du pays et le mur d'encouragement", "Community: the country's League and the encouragement wall"),
  // Studio web.
  calendrier: shot("studio/calendrier.webp", 2400, 1500, "Studio web : calendrier des méditations de l'année avec leur statut", "Web studio: the year's meditation calendar with each status"),
  editeur: shot("studio/editeur.webp", 2400, 1500, "Studio web : éditeur en 4 étapes avec aperçu en direct sur un téléphone", "Web studio: 4-step editor with a live phone preview"),
  moderation: shot("studio/communaute.webp", 2400, 1500, "Studio web : modération des messages signalés sur le mur d'encouragement", "Web studio: moderating reported posts on the encouragement wall"),
  cantiques: shot("studio/cantiques.webp", 1200, 750, "Studio web : bibliothèque de cantiques avec paroles", "Web studio: hymn library with lyrics"),
  medias: shot("studio/medias.webp", 1200, 750, "Studio web : médiathèque des images et audios", "Web studio: image and audio library"),
  statistiques: shot("studio/statistiques.webp", 1200, 750, "Studio web : statistiques de lecture (données d'exemple)", "Web studio: reading statistics (sample data)"),
  relecture: shot("studio/relecture.webp", 1200, 492, "Studio web : une méditation prête à être envoyée en relecture", "Web studio: a meditation ready to be sent for review"),
  // Recadrages.
  etapes: shot("details/etapes.webp", 900, 431, "En haut de chaque étape, l'avancement du rendez-vous et une seule consigne", "At the top of each step, the progress of the meditation and a single instruction"),
  livre: shot("details/livre.webp", 900, 600, "Carte « Termine ta méditation dans RDV The Book »", "“Termine ta méditation dans RDV The Book” card"),
  ligue: shot("details/ligue.webp", 900, 431, "La Ligue locale et son bouton WhatsApp, en tête de la communauté", "The local League and its WhatsApp button, at the top of the community"),
  logo: shot("details/logo.webp", 420, 300, "Logo RDV The App", "RDV The App logo"),
};

export const video = {
  src: `${IMG}/video/rdv-the-app-presentation.mp4`,
  poster: `${IMG}/video/poster.webp`,
  width: 720,
  height: 1280,
};

const fr = {
  meta: {
    title: "RDV The App — Étude de cas",
    description:
      "De la vision au prototype codé : comment j'ai porté, conçu et développé RDV The App et son studio de rédaction pour la Ligue pour la Lecture de la Bible.",
  },
  back: "← Toutes les réalisations",
  kicker: "Étude de cas · Application mobile & plateforme web",
  title: "RDV The App",
  lead: "De la vision au prototype codé : repenser le rendez-vous quotidien des jeunes avec la Bible.",
  tryCta: "Essayer le prototype",
  facts: [
    { label: "Client", value: "Ligue pour la Lecture de la Bible (Scripture Union)" },
    { label: "Mon rôle", value: "Porteur du projet, design, front-end" },
    { label: "Supports", value: "App mobile + studio web" },
    { label: "Statut", value: "Prototype" },
  ],

  challenge: {
    label: "Le défi",
    title: "Un guide aimé, un public qui a changé.",
    paragraphs: [
      "Depuis toujours, RDV The Book accompagne les jeunes dans leur lecture quotidienne de la Bible.",
      "L'application qui le prolonge avait été pensée loin de son public réel : des jeunes d'Afrique francophone, sur smartphone, souvent avec une connexion limitée. La Ligue voulait un rendez-vous qui leur ressemble, sans remplacer le livre, et qui relie chaque jeune à la Ligue de son pays.",
    ],
    figures: [
      { value: "20", unit: "min", label: "chaque matin, à son rythme" },
      { value: "4", unit: "étapes", label: "la méthode du livre" },
      { value: "14", unit: "pays", label: "une app commune" },
    ],
  },

  roles: {
    label: "Mon rôle",
    title: "Trois casquettes, un seul projet.",
    items: [
      {
        icon: "product",
        title: "Produit",
        text: "J'ai cadré la vision, défini le périmètre, chiffré la construction et l'hébergement, et découpé le projet en phases.",
        extraLabel: "Livrables",
        extra: ["Document de vision", "Document technique et budget"],
      },
      {
        icon: "design",
        title: "Design",
        text: "J'ai conçu le parcours, les écrans de l'app et du studio, et l'identité visuelle.",
        extraLabel: "",
        extra: [],
      },
      {
        icon: "code",
        title: "Code",
        text: "J'ai développé moi-même le prototype de l'app et le studio de rédaction.",
        extraLabel: "Outils",
        extra: ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
    ],
  },

  decisions: {
    label: "Décisions clés",
    title: "Quatre choix qui ont façonné l'app.",
    why: "Pourquoi",
    items: [
      {
        title: "Un écran, une action",
        text: "Pour que le jeune avance pas à pas, sans se perdre, dans un temps réaliste d'environ 20 minutes.",
        shot: "etapes",
      },
      {
        title: "Le livre reste au centre",
        text: "L'app renvoie au commentaire du jour dans RDV The Book ; les réponses s'écrivent dans l'app.",
        shot: "livre",
      },
      {
        title: "Pensé pour les petites connexions",
        text: "Prévu pour un chargement léger et une méditation du jour consultable hors ligne.",
        shot: "",
      },
      {
        title: "Chaque jeune relié à sa Ligue",
        text: "Une communauté par pays, un lien direct vers la Ligue nationale et une modération locale.",
        shot: "ligue",
      },
    ],
  },

  journey: {
    label: "Le parcours",
    title: "Le rendez-vous, vécu de l'intérieur.",
    intro: "Environ 20 minutes chaque matin, en 4 étapes. Chacun va à son rythme.",
    steps: [
      { title: "Fais une pause", text: "Une prière pour commencer, et des chants à écouter avec leurs paroles.", shot: "pause" },
      { title: "Lis ta Bible", text: "Le passage du jour à lire ou à écouter, en plusieurs versions. On peut surligner un verset.", shot: "bible" },
      { title: "Médite", text: "Les questions du jour, le renvoi au commentaire dans RDV The Book, et une réponse écrite ou vocale.", shot: "medite" },
      { title: "Vis-le", text: "Deux défis concrets, une prière, et le verset du jour à partager en story ou sur WhatsApp.", shot: "visle" },
    ],
    aroundTitle: "Autour du rendez-vous",
    around: [
      { title: "Fin du rendez-vous", text: "La série de jours et les défis à vivre.", shot: "partager" },
      { title: "Journal", text: "Réflexions, notes vocales, versets surlignés.", shot: "journal" },
      { title: "Archives", text: "Les méditations passées, les jours à rattraper.", shot: "archives" },
      { title: "Communauté", text: "La Ligue du pays et le mur d'encouragement.", shot: "communaute" },
    ],
    examples: "Les prénoms, messages et compteurs visibles sur les écrans sont des exemples.",
  },

  studio: {
    label: "Le studio web",
    title: "Derrière l'app, un studio pour préparer toute l'année.",
    intro: "Le calendrier des 365 jours montre ce qui est publié, programmé, à relire ou encore à écrire.",
    columns: [
      { title: "Écrire en voyant le résultat", text: "L'éditeur suit les 4 étapes du rendez-vous, avec un aperçu en direct sur un téléphone.", shot: "editeur" },
      { title: "Les Ligues nationales", text: "Chaque Ligue modère le mur de son pays et renseigne son lien WhatsApp.", shot: "moderation" },
    ],
    thumbs: [
      { title: "Cantiques", shot: "cantiques" },
      { title: "Médiathèque", shot: "medias" },
      { title: "Statistiques", shot: "statistiques" },
      { title: "Relecture & publication", shot: "relecture" },
    ],
    examples: "Les compteurs du studio sont des données d'exemple.",
  },

  timeline: {
    label: "Le parcours du projet",
    title: "De l'idée à la vidéo de présentation.",
    milestones: ["Cadrage", "Maquettes", "Prototype codé", "Studio de rédaction", "Document technique & budget", "Vidéo de présentation"],
    videoTitle: "La vidéo de présentation",
    videoText: "Un format vertical, pensé pour être partagé sur les réseaux.",
    play: "Lire la vidéo de présentation",
    videoFallback: "Votre navigateur ne peut pas lire cette vidéo.",
  },

  identity: {
    label: "Identité",
    text: "Un ton chaleureux, jeune et recueilli : des couleurs nettes pour les actions, et une typographie qui distingue la Parole du reste du texte.",
    colors: [
      { name: "Bleu", hex: "#0168FF" },
      { name: "Marine", hex: "#001530" },
      { name: "Turquoise", hex: "#09B4AC" },
      { name: "Série", hex: "#FF8A00" },
      { name: "Défi", hex: "#047857" },
    ],
    typeLabel: "interface et textes",
    verse: "« Je me réjouis maintenant dans mes souffrances pour vous. »",
    verseRef: "Colossiens 1.24 — versets en serif italique",
  },

  next: {
    title: "Et maintenant ?",
    text: "Les interfaces sont réelles et cliquables. Prochaine étape : construire le serveur, puis publier l'application sur l'App Store et Google Play.",
    status: "Prototype — publication sur l'App Store et Google Play à venir",
    learnedLabel: "Ce que ce projet m'a appris",
    learned: "Porter un projet de bout en bout m'a appris à décider tôt, à écrire avant de dessiner, et à tester vite avec un vrai prototype.",
  },

  nextProject: { label: "Projet suivant", name: "Zeyhii", type: "Identité de marque" },
};

export type RdvDict = typeof fr;

const en: RdvDict = {
  meta: {
    title: "RDV The App — Case study",
    description:
      "From vision to coded prototype: how I led, designed and built RDV The App and its editorial studio for Scripture Union.",
  },
  back: "← All work",
  kicker: "Case study · Mobile app & web platform",
  title: "RDV The App",
  lead: "From vision to coded prototype: rethinking young people's daily time with the Bible.",
  tryCta: "Try the prototype",
  facts: [
    { label: "Client", value: "Scripture Union (Ligue pour la Lecture de la Bible)" },
    { label: "My role", value: "Project lead, design, front-end" },
    { label: "Platforms", value: "Mobile app + web studio" },
    { label: "Status", value: "Prototype" },
  ],

  challenge: {
    label: "The challenge",
    title: "A much-loved guide, an audience that has changed.",
    paragraphs: [
      "For years, RDV The Book has guided young people through their daily Bible reading.",
      "The app that extends it had been designed far from its real audience: young people in French-speaking Africa, on smartphones, often with limited connectivity. Scripture Union wanted a daily meditation that feels like them, without replacing the book, and that connects each young person to the League in their country.",
    ],
    figures: [
      { value: "20", unit: "min", label: "every morning, at your own pace" },
      { value: "4", unit: "steps", label: "the book's method" },
      { value: "14", unit: "countries", label: "one shared app" },
    ],
  },

  roles: {
    label: "My role",
    title: "Three hats, one project.",
    items: [
      {
        icon: "product",
        title: "Product",
        text: "I shaped the vision, defined the scope, estimated the build and hosting costs, and split the project into phases.",
        extraLabel: "Deliverables",
        extra: ["Vision document", "Technical document and budget"],
      },
      {
        icon: "design",
        title: "Design",
        text: "I designed the user journey, the app and studio screens, and the visual identity.",
        extraLabel: "",
        extra: [],
      },
      {
        icon: "code",
        title: "Code",
        text: "I built the app prototype and the editorial studio myself.",
        extraLabel: "Tools",
        extra: ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
    ],
  },

  decisions: {
    label: "Key decisions",
    title: "Four choices that shaped the app.",
    why: "Why",
    items: [
      { title: "One screen, one action", text: "So young people move forward step by step, without getting lost, in a realistic time of about 20 minutes.", shot: "etapes" },
      { title: "The book stays at the centre", text: "The app points to the day's commentary in RDV The Book; answers are written in the app.", shot: "livre" },
      { title: "Built for weak connections", text: "Planned for light loading and a daily meditation available offline.", shot: "" },
      { title: "Every young person linked to their League", text: "One community per country, a direct link to the national League, and local moderation.", shot: "ligue" },
    ],
  },

  journey: {
    label: "The journey",
    title: "The daily meditation, from the inside.",
    intro: "About 20 minutes every morning, in 4 steps. Everyone goes at their own pace.",
    steps: [
      { title: "Pause", text: "An opening prayer, and songs to listen to with their lyrics.", shot: "pause" },
      { title: "Read your Bible", text: "The day's passage to read or listen to, in several versions. You can highlight a verse.", shot: "bible" },
      { title: "Meditate", text: "The day's questions, the link to the commentary in RDV The Book, and a written or voice answer.", shot: "medite" },
      { title: "Live it", text: "Two concrete challenges, a prayer, and the verse of the day to share as a story or on WhatsApp.", shot: "visle" },
    ],
    aroundTitle: "Around the meditation",
    around: [
      { title: "End of the meditation", text: "The day streak and the challenges to live.", shot: "partager" },
      { title: "Journal", text: "Reflections, voice notes, highlighted verses.", shot: "journal" },
      { title: "Archive", text: "Past meditations, days to catch up on.", shot: "archives" },
      { title: "Community", text: "The country's League and the encouragement wall.", shot: "communaute" },
    ],
    examples: "Names, messages and counters shown on the screens are examples.",
  },

  studio: {
    label: "The web studio",
    title: "Behind the app, a studio to prepare the whole year.",
    intro: "The 365-day calendar shows what is published, scheduled, to review or still to write.",
    columns: [
      { title: "Write while seeing the result", text: "The editor follows the 4 steps of the meditation, with a live preview on a phone.", shot: "editeur" },
      { title: "National Leagues", text: "Each League moderates its country's wall and sets its WhatsApp link.", shot: "moderation" },
    ],
    thumbs: [
      { title: "Hymns", shot: "cantiques" },
      { title: "Media library", shot: "medias" },
      { title: "Statistics", shot: "statistiques" },
      { title: "Review & publishing", shot: "relecture" },
    ],
    examples: "Studio counters are sample data.",
  },

  timeline: {
    label: "Project timeline",
    title: "From the idea to the presentation video.",
    milestones: ["Framing", "Mockups", "Coded prototype", "Editorial studio", "Technical document & budget", "Presentation video"],
    videoTitle: "The presentation video",
    videoText: "A vertical format, made to be shared on social media.",
    play: "Play the presentation video",
    videoFallback: "Your browser cannot play this video.",
  },

  identity: {
    label: "Identity",
    text: "A warm, young and prayerful tone: clear colours for actions, and typography that sets Scripture apart from the rest of the text.",
    colors: [
      { name: "Blue", hex: "#0168FF" },
      { name: "Navy", hex: "#001530" },
      { name: "Turquoise", hex: "#09B4AC" },
      { name: "Streak", hex: "#FF8A00" },
      { name: "Challenge", hex: "#047857" },
    ],
    typeLabel: "interface and text",
    verse: "« Je me réjouis maintenant dans mes souffrances pour vous. »",
    verseRef: "Colossians 1.24 — verses in italic serif",
  },

  next: {
    title: "What's next?",
    text: "The interfaces are real and clickable. Next step: build the server, then publish the app on the App Store and Google Play.",
    status: "Prototype — App Store and Google Play release to come",
    learnedLabel: "What this project taught me",
    learned: "Leading a project end to end taught me to decide early, to write before designing, and to test quickly with a real prototype.",
  },

  nextProject: { label: "Next project", name: "Zeyhii", type: "Brand identity" },
};

export const rdvDict: Record<Locale, RdvDict> = { fr, en };
export type ShotKey = keyof typeof shots;
