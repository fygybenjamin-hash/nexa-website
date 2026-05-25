export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  sections: { heading?: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "piloter-tresorerie-croissance",
    title: "Piloter sa trésorerie en période de croissance",
    excerpt: "Les bonnes pratiques pour sécuriser votre BFR au Sénégal.",
    date: "Mai 2026",
    category: "Finance",
    readTime: "6 min",
    sections: [
      {
        paragraphs: [
          "La croissance d'une entreprise au Sénégal s'accompagne souvent d'une tension sur la trésorerie : délais clients allongés, stocks qui augmentent, investissements à financer. Sans pilotage, le besoin en fonds de roulement (BFR) peut fragiliser une activité pourtant rentable.",
          "Un tableau de trésorerie prévisionnel hebdomadaire ou mensuel reste l'outil le plus efficace pour anticiper les écarts et agir avant la rupture de cash.",
        ],
      },
      {
        heading: "Sécuriser le poste clients",
        paragraphs: [
          "Analysez l'ancienneté des créances par client et par segment. Fixez des plafonds d'encours, des conditions de paiement claires et un processus de relance systématique dès J+7 après échéance.",
          "Dans les secteurs où les délais sont structurellement longs, envisagez l'affacturage ou la mobilisation de créances pour transformer le poste clients en liquidités.",
        ],
      },
      {
        heading: "Optimiser stocks et fournisseurs",
        paragraphs: [
          "Identifiez les références à forte rotation et celles qui immobilisent inutilement de la trésorerie. Négociez des délais fournisseurs alignés sur votre cycle de conversion du cash.",
          "Chaque jour de BFR gagné améliore directement votre capacité à financer la croissance sans recourir systématiquement à la dette.",
        ],
      },
      {
        heading: "Ce que NEXA peut faire pour vous",
        paragraphs: [
          "Nous accompagnons les TPE et PME dans la construction de tableaux de bord de trésorerie, la modélisation de scénarios et l'optimisation du BFR, avec une lecture adaptée au contexte sénégalais et UEMOA.",
        ],
      },
    ],
  },
  {
    slug: "intelligence-economique-uemoa",
    title: "Intelligence économique en zone UEMOA",
    excerpt: "Anticiper les tendances réglementaires et sectorielles.",
    date: "Avril 2026",
    category: "Veille",
    readTime: "7 min",
    sections: [
      {
        paragraphs: [
          "L'intelligence économique consiste à collecter, analyser et diffuser des informations utiles pour la décision : marché, concurrence, réglementation, risques pays. Dans l'espace UEMOA, les évolutions sont rapides et différenciées d'un pays à l'autre.",
          "Pour un dirigeant, l'enjeu n'est pas d'accumuler des données, mais de disposer de signaux faibles exploitables pour ajuster sa stratégie.",
        ],
      },
      {
        heading: "Veille réglementaire et fiscale",
        paragraphs: [
          "Suivez les réformes fiscales, douanières et sectorielles dans chaque pays cible. Une expansion au Burkina Faso, en Côte d'Ivoire ou au Mali suppose de comprendre les contraintes locales avant d'engager des investissements.",
          "Une matrice de veille par pays et par thème (fiscalité, droit des affaires, change) structure l'information et évite les surprises en phase d'exécution.",
        ],
      },
      {
        heading: "Cartographier la concurrence",
        paragraphs: [
          "Au-delà des prix, analysez les positionnements, parts de marché estimées, alliances et capacités de production des acteurs clés. Les études de marché UEMOA gagnent en pertinence lorsqu'elles intègrent la réalité du terrain et la capacité de paiement des clients finaux.",
        ],
      },
      {
        heading: "Transformer l'information en décision",
        paragraphs: [
          "Synthétisez vos findings dans un document de décision : opportunités, risques, scénarios et recommandations. NEXA réalise des études de marché, audits et veille sectorielle pour sécuriser vos choix d'investissement et de développement en Afrique de l'Ouest.",
        ],
      },
    ],
  },
  {
    slug: "power-bi-directions-financieres",
    title: "Power BI pour les directions financières",
    excerpt: "Construire un tableau de bord décisionnel en 5 étapes.",
    date: "Mars 2026",
    category: "Formation",
    readTime: "8 min",
    sections: [
      {
        paragraphs: [
          "Power BI permet de connecter vos données comptables, commerciales et opérationnelles dans des tableaux de bord interactifs. Pour une direction financière, l'objectif est simple : voir rapidement la performance, les écarts et les leviers d'action.",
          "Voici une méthode en cinq étapes, éprouvée dans nos missions d'accompagnement et de formation.",
        ],
      },
      {
        heading: "1. Définir les indicateurs clés",
        paragraphs: [
          "Listez les KPI indispensables : chiffre d'affaires, marge, trésorerie, BFR, DSO, DPO, rentabilité par activité. Chaque indicateur doit répondre à une question métier précise, pas à une curiosité statistique.",
        ],
      },
      {
        heading: "2. Structurer les sources de données",
        paragraphs: [
          "Identifiez les fichiers Excel, ERP ou exports comptables à intégrer. Power Query sert à nettoyer, fusionner et automatiser les transformations pour éviter les retraitements manuels chaque mois.",
        ],
      },
      {
        heading: "3. Modéliser un modèle de données fiable",
        paragraphs: [
          "Créez des tables de faits (écritures, ventes) et des tables de dimensions (clients, produits, dates). Un modèle en étoile bien conçu garantit des calculs cohérents et des temps de rafraîchissement acceptables.",
        ],
      },
      {
        heading: "4. Concevoir des visuels lisibles",
        paragraphs: [
          "Privilégiez peu de graphiques, bien choisis : courbes de tendance, barres comparatives, jauges pour les objectifs. Utilisez la charte NEXA (lisibilité, contrastes) pour un rendu professionnel en comité de direction.",
        ],
      },
      {
        heading: "5. Diffuser et former les équipes",
        paragraphs: [
          "Publiez sur Power BI Service, gérez les droits d'accès et planifiez les actualisations. Formez les utilisateurs à l'interprétation des indicateurs pour ancrer une culture data-driven.",
          "NEXA propose des formations Power BI & Power Query adaptées aux équipes finance au Sénégal et dans l'espace UEMOA.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
