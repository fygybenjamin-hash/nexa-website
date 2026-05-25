import type { IconName } from "@/lib/icon-names";
import { IMAGES } from "@/lib/images";

const servicesData = [
  {
    slug: "conseil-strategie-financiere",
    number: 1,
    title: "Conseil & Stratégie Financière",
    short:
      "Structuration, financement et pilotage financier pour startups, TPE et PME.",
    iconName: "LineChart" as IconName,
    color: "navy" as const,
    image: IMAGES.services.conseil,
    sections: [
      {
        title: "Porteurs de projet & Startups",
        items: [
          "Ingénierie du modèle économique",
          "Modélisation financière",
          "Ingénierie juridique & levée de fonds",
        ],
      },
      {
        title: "TPE & PME",
        items: [
          "Pilotage financier",
          "Optimisation du cycle d'exploitation",
          "Ingénierie de la dette",
        ],
      },
    ],
    features: [
      "Accompagnement des entreprises",
      "Structuration financière",
      "Financement & levée de fonds",
      "Modèle économique & modélisation",
      "Pilotage financier",
      "Optimisation du BFR",
      "Ingénierie de la dette",
    ],
    process: [
      "Diagnostic & cadrage stratégique",
      "Modélisation & scénarios financiers",
      "Structuration & plan de financement",
      "Accompagnement opérationnel & suivi",
    ],
    faq: [
      {
        q: "Accompagnez-vous les startups en phase d'amorçage ?",
        a: "Oui, nous accompagnons les porteurs de projet dès la structuration du modèle économique jusqu'à la levée de fonds.",
      },
      {
        q: "Proposez-vous un accompagnement continu ?",
        a: "Nous proposons des missions ponctuelles ou un suivi mensuel selon vos besoins de pilotage.",
      },
    ],
  },
  {
    slug: "accompagnement-operationnel",
    number: 2,
    title: "Accompagnement Opérationnel, Formalisation & Contrôle de Gestion",
    short:
      "Reporting, tableaux de bord, conformité et optimisation de la fonction finance.",
    iconName: "Users" as IconName,
    color: "gold" as const,
    image: IMAGES.services.operationnel,
    sections: [
      {
        title: "Appui aux Directions Financières",
        items: [
          "Soutien opérationnel & reporting",
          "Optimisation de la fonction finance",
          "Renforcement des capacités des équipes",
        ],
      },
      {
        title: "Contrôle de Gestion & Pilotage",
        items: [
          "Tableaux de bord & KPIs",
          "Gestion budgétaire",
          "Comptabilité analytique & rentabilité",
        ],
      },
      {
        title: "Formalisation & Processus",
        items: [
          "Passage à la formalisation",
          "Conformité fiscale & réglementaire",
          "Procédures internes",
        ],
      },
    ],
    features: [
      "Soutien opérationnel aux directions financières",
      "Reporting & tableaux de bord KPI",
      "Gestion budgétaire",
      "Comptabilité analytique",
      "Formalisation des procédures",
      "Conformité fiscale et réglementaire",
      "Renforcement des capacités",
    ],
    process: [
      "Audit de la fonction finance",
      "Conception des outils de pilotage",
      "Déploiement & formation des équipes",
      "Suivi des performances",
    ],
    faq: [
      {
        q: "Pouvez-vous mettre en place un tableau de bord Power BI ?",
        a: "Oui, nous concevons et déployons des tableaux de bord sur mesure, notamment avec Power BI.",
      },
      {
        q: "Intervenez-vous pour la formalisation des TPE ?",
        a: "Nous accompagnons la transition vers la formalisation avec un plan adapté à votre taille.",
      },
    ],
  },
  {
    slug: "etudes-intelligence-economique",
    number: 3,
    title: "Études, Veille & Intelligence Économique",
    short:
      "Études de marché, faisabilité, audits et veille sectorielle au Sénégal et en UEMOA.",
    iconName: "Search" as IconName,
    color: "navy" as const,
    image: IMAGES.services.etudes,
    sections: [
      {
        title: "Études de Marché & de Faisabilité",
        items: [
          "Analyse de la demande & capacité de paiement",
          "Cartographie concurrentielle Sénégal & UEMOA",
        ],
      },
      {
        title: "Audits & Veille",
        items: [
          "Audits organisationnels & opérationnels",
          "Veille sectorielle & intelligence économique",
        ],
      },
    ],
    features: [
      "Études de marché",
      "Études de faisabilité",
      "Analyse de la demande",
      "Cartographie concurrentielle",
      "Audits organisationnels",
      "Audits opérationnels",
      "Veille sectorielle",
      "Intelligence économique",
    ],
    process: [
      "Cadrage & problématique",
      "Collecte & analyse des données",
      "Modélisation & recommandations",
      "Livraison & accompagnement décisionnel",
    ],
    faq: [
      {
        q: "Couvrez-vous l'ensemble de l'espace UEMOA ?",
        a: "Oui, nos études intègrent les spécificités du Sénégal et des marchés de l'UEMOA.",
      },
      {
        q: "Quel délai pour une étude de faisabilité ?",
        a: "Selon la complexité, entre 3 et 8 semaines avec livrables structurés.",
      },
    ],
  },
  {
    slug: "formation-renforcement",
    number: 4,
    title: "Formation & Renforcement des Capacités",
    short:
      "Formations pratiques pour dirigeants, équipes et professionnels : Excel, Power BI, finance.",
    iconName: "GraduationCap" as IconName,
    color: "gold" as const,
    image: IMAGES.services.formation,
    sections: [
      {
        title: "Pour les Dirigeants",
        items: [
          "Conception de modèle économique",
          "Lecture des états financiers",
          "Pilotage de la performance",
        ],
      },
      {
        title: "Pour les Équipes Internes",
        items: [
          "Comptabilité & fiscalité sénégalaise",
          "Contrôle de gestion",
          "Reporting financier",
        ],
      },
      {
        title: "Professionnels & Étudiants",
        items: [
          "Excel avancé & modélisation financière",
          "Power BI, Power Query & analyse de données",
        ],
      },
    ],
    features: [
      "Excel avancé",
      "Modélisation financière",
      "Power BI & Power Query",
      "Reporting financier",
      "Comptabilité & fiscalité",
      "Contrôle de gestion",
    ],
    process: [
      "Évaluation des besoins",
      "Programme sur-mesure",
      "Sessions pratiques & cas réels",
      "Certificat de participation",
    ],
    faq: [
      {
        q: "Les formations sont-elles en présentiel ou à distance ?",
        a: "Nous proposons les deux formats, au Sénégal et dans l'espace UEMOA.",
      },
      {
        q: "Puis-je télécharger une brochure ?",
        a: "Oui, une brochure PDF est disponible sur la page Formations.",
      },
    ],
  },
] as const;

export const services = servicesData;
export type Service = (typeof servicesData)[number];
