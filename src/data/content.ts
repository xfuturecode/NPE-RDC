import type { Area, Article, Contact, Partner, Project } from "@/types";

export const vision =
  "Un monde où la biodiversité est préservée et où les communautés locales vivent en harmonie avec leur environnement.";

export const images = {
  hero: "/images/hero.webp",
  river: "/images/river.webp",
  gorilla: "/images/domain-0.webp",
  seedling: "/images/domain-1.webp",
  community: "/images/domain-2.webp",
  field: "/images/domain-3.webp",
};

export const areas: Area[] = [
  {
    id: "biodiversite",
    title: "Protection de l’environnement et de la biodiversité",
    image: images.river,
    description:
      "Préserver les écosystèmes et la diversité des espèces qui font la richesse naturelle de la RDC.",
    objectives: [
      "Identifier les milieux et les espèces à protéger.",
      "Encourager la prise en compte de la biodiversité dans les décisions locales.",
    ],
    activities: [
      "Observation des milieux naturels et de leurs pressions.",
      "Sensibilisation à la préservation des habitats.",
    ],
  },
  {
    id: "reboisement",
    title: "Reboisement et gestion durable des ressources naturelles",
    image: images.seedling,
    description:
      "Restaurer les milieux dégradés et encourager une gestion des ressources qui respecte les besoins des générations futures.",
    objectives: [
      "Favoriser la régénération des milieux dégradés.",
      "Promouvoir des pratiques adaptées aux écosystèmes locaux.",
    ],
    activities: [
      "Appui aux pépinières et plantations d’essences adaptées.",
      "Sensibilisation à la gestion des sols, de l’eau et des forêts.",
    ],
  },
  {
    id: "faune",
    title: "Conservation de la faune et lutte contre le braconnage",
    image: images.gorilla,
    description:
      "Préserver la faune sauvage et ses habitats en renforçant la prévention et la mobilisation communautaire.",
    objectives: [
      "Réduire les pressions sur les espèces menacées.",
      "Encourager la participation des communautés à la conservation.",
    ],
    activities: [
      "Sensibilisation aux conséquences du braconnage.",
      "Promotion de pratiques respectueuses de la faune et de ses habitats.",
    ],
  },
  {
    id: "conflits",
    title: "Prévention et résolution des conflits homme-faune",
    image: images.gorilla,
    description:
      "Réduire les risques liés aux interactions entre la faune et les populations riveraines.",
    objectives: [
      "Mieux comprendre les situations de conflit.",
      "Favoriser des réponses préventives qui protègent les personnes et la faune.",
    ],
    activities: [
      "Dialogue avec les populations riveraines.",
      "Sensibilisation aux mesures de prévention adaptées.",
    ],
  },
  {
    id: "cohabitation",
    title: "Cohabitation pacifique entre communautés locales",
    image: images.community,
    description:
      "Favoriser le dialogue et la coopération entre les peuples autochtones pygmées et les populations bantoues riveraines.",
    objectives: [
      "Renforcer la participation équitable des communautés.",
      "Encourager la résolution pacifique des différends liés aux ressources naturelles.",
    ],
    activities: [
      "Espaces de dialogue communautaire.",
      "Sensibilisation aux droits et à la gestion concertée des ressources.",
    ],
  },
  {
    id: "droits",
    title: "Protection des droits des femmes et des enfants",
    image: images.community,
    description:
      "Promouvoir la dignité, la sécurité et la participation des femmes et des enfants dans la vie communautaire.",
    objectives: [
      "Renforcer la connaissance des droits.",
      "Favoriser la participation des femmes aux décisions locales.",
    ],
    activities: [
      "Sessions d’information et de sensibilisation.",
      "Orientation vers les services compétents, lorsqu’ils sont accessibles.",
    ],
  },
  {
    id: "violences",
    title: "Lutte contre les violences basées sur le genre",
    image: images.community,
    description:
      "Contribuer à la prévention des violences et à une meilleure connaissance des ressources d’accompagnement.",
    objectives: [
      "Prévenir les violences par le dialogue et l’information.",
      "Promouvoir une approche respectueuse des personnes concernées.",
    ],
    activities: [
      "Sensibilisation communautaire.",
      "Information sur les dispositifs d’écoute et d’accompagnement disponibles.",
    ],
  },
  {
    id: "oiseaux",
    title: "Clubs d’amis des oiseaux en milieu scolaire",
    image: images.field,
    description:
      "Faire découvrir aux élèves les oiseaux de leur environnement et le rôle qu’ils jouent dans les écosystèmes.",
    objectives: [
      "Développer l’observation de la nature à l’école.",
      "Encourager la protection des oiseaux et de leurs habitats.",
    ],
    activities: [
      "Animation de clubs et sorties d’observation encadrées.",
      "Création de carnets de terrain et de supports pédagogiques.",
    ],
  },
  {
    id: "education",
    title: "Éducation et sensibilisation environnementale",
    image: images.seedling,
    description:
      "Donner aux jeunes et aux communautés les moyens de comprendre les enjeux environnementaux et d’agir à leur échelle.",
    objectives: [
      "Rendre les connaissances écologiques accessibles.",
      "Encourager des pratiques quotidiennes durables.",
    ],
    activities: [
      "Ateliers et animations pédagogiques.",
      "Conception de supports de sensibilisation.",
    ],
  },
  {
    id: "sante",
    title: "Santé communautaire",
    image: images.community,
    description:
      "Promouvoir la prévention et la compréhension des liens entre santé, environnement et conditions de vie.",
    objectives: [
      "Renforcer l’accès à l’information préventive.",
      "Encourager des pratiques favorables à la santé et à l’hygiène.",
    ],
    activities: [
      "Échanges communautaires sur la prévention.",
      "Sensibilisation aux liens entre eau, hygiène et santé.",
    ],
  },
  {
    id: "geomatique",
    title: "Formation en géomatique et SIG",
    image: images.field,
    description:
      "Développer les compétences en cartographie et en analyse spatiale, notamment avec ArcGIS et QGIS.",
    objectives: [
      "Renforcer l’autonomie dans l’usage des outils SIG.",
      "Aider à mobiliser les données géographiques pour éclairer les décisions.",
    ],
    activities: [
      "Initiation à la collecte et à la gestion de données géographiques.",
      "Exercices pratiques de cartographie et d’analyse dans QGIS et ArcGIS.",
    ],
  },
  {
    id: "cartographie",
    title: "Cartographie des risques environnementaux",
    image: images.river,
    description:
      "Mieux localiser et comprendre les risques qui touchent les écosystèmes et les populations.",
    objectives: [
      "Documenter les zones exposées aux aléas.",
      "Appuyer la prévention et la planification locale.",
    ],
    activities: [
      "Collecte d’observations et cartographie participative.",
      "Production de cartes de synthèse pour les acteurs locaux.",
    ],
  },
  {
    id: "developpement",
    title: "Sécurité alimentaire, entrepreneuriat et WASH",
    image: images.seedling,
    description:
      "Relier la gestion durable des ressources aux moyens de subsistance et à l’accès à l’eau, à l’assainissement et à l’hygiène.",
    objectives: [
      "Encourager des moyens de subsistance durables.",
      "Promouvoir l’hygiène et une gestion sûre de l’eau.",
    ],
    activities: [
      "Sensibilisation à l’agriculture durable et à l’entrepreneuriat local.",
      "Information sur l’eau, l’assainissement et les pratiques d’hygiène.",
    ],
  },
];

export const featuredAreas = [
  { area: "biodiversite", title: "Environnement et biodiversité" },
  { area: "faune", title: "Conservation de la faune" },
  { area: "conflits", title: "Prévention des conflits homme-faune" },
  { area: "droits", title: "Protection des femmes et des enfants" },
  { area: "education", title: "Éducation environnementale" },
  { area: "sante", title: "Santé et développement communautaire" },
  { area: "geomatique", title: "Formation et renforcement des capacités" },
  { area: "cohabitation", title: "Cohabitation pacifique" },
];

export const governance = [
  "Assemblée Générale",
  "Conseil d’Administration",
  "Direction Exécutive",
  "Commission de Contrôle et d’Arbitrage",
  "Coordinations provinciales et territoriales",
];

// Ajouter ici uniquement les contenus et coordonnées validés par l’organisation.
export const projects: Project[] = [];
export const articles: Article[] = [];
export const partners: Partner[] = [];
export const contact: Contact = {
  logo: "/logo.jpeg",
  socials: [],
};
