import type { IconName } from "@/lib/icon-names";

export const values: {
  iconName: IconName;
  title: string;
  description: string;
}[] = [
  { iconName: "Target", title: "Expertise", description: "Approche rigoureuse et sur-mesure." },
  {
    iconName: "BarChart3",
    title: "Performance",
    description: "Des solutions concrètes pour des résultats durables.",
  },
  {
    iconName: "ShieldCheck",
    title: "Confiance",
    description: "Engagement, éthique et confidentialité.",
  },
  { iconName: "Globe2", title: "Couverture", description: "Sénégal et espace UEMOA." },
];

export const whyChoose = [
  {
    title: "Résultats mesurables",
    description: "Des indicateurs clairs et un suivi rigoureux de la performance.",
  },
  {
    title: "Expertise locale & régionale",
    description: "Connaissance approfondie du Sénégal et de l'espace UEMOA.",
  },
  {
    title: "Accompagnement personnalisé",
    description: "Chaque mission est adaptée à votre contexte et vos objectifs.",
  },
  {
    title: "Confidentialité",
    description: "Éthique professionnelle et protection de vos données sensibles.",
  },
  {
    title: "Méthodes modernes",
    description: "Outils digitaux, data analytics et bonnes pratiques internationales.",
  },
  {
    title: "Vision stratégique",
    description: "Transformer les chiffres en décisions durables et impactantes.",
  },
];

export const stats = [
  { value: 50, suffix: "+", label: "Missions accompagnées" },
  { value: 4, suffix: "", label: "Pôles d'expertise" },
  { value: 8, suffix: "", label: "Pays UEMOA couverts" },
  { value: 98, suffix: "%", label: "Satisfaction clients" },
];

export const testimonials = [
  {
    name: "Amadou D.",
    role: "CEO, Startup Tech – Dakar",
    text: "NEXA nous a permis de structurer notre levée de fonds avec un business plan convaincant. Un accompagnement professionnel et réactif.",
    rating: 5,
  },
  {
    name: "Fatou S.",
    role: "DAF, PME Agroalimentaire",
    text: "Les tableaux de bord mis en place ont transformé notre pilotage. Nous avons une vision claire de notre rentabilité.",
    rating: 5,
  },
  {
    name: "Ibrahima K.",
    role: "Directeur, Institution financière",
    text: "Leur expertise en intelligence économique UEMOA est précieuse pour nos décisions d'investissement.",
    rating: 5,
  },
  {
    name: "Mariama L.",
    role: "Responsable Formation, Groupe industriel",
    text: "Formations Excel et Power BI de très haut niveau. Nos équipes sont autonomes sur le reporting.",
    rating: 5,
  },
];

export const clients = ["Startups", "TPE / PME", "Grandes entreprises", "Institutions"];

export const formationCatalog = [
  {
    title: "Excel Avancé & Modélisation Financière",
    duration: "3 jours",
    audience: "Professionnels & étudiants",
    level: "Intermédiaire / Avancé",
  },
  {
    title: "Power BI & Power Query",
    duration: "2 jours",
    audience: "Équipes finance & data",
    level: "Intermédiaire",
  },
  {
    title: "Pilotage de la Performance",
    duration: "2 jours",
    audience: "Dirigeants",
    level: "Tous niveaux",
  },
  {
    title: "Comptabilité & Fiscalité Sénégalaise",
    duration: "3 jours",
    audience: "Équipes internes",
    level: "Intermédiaire",
  },
  {
    title: "Contrôle de Gestion & Reporting",
    duration: "3 jours",
    audience: "Contrôleurs de gestion",
    level: "Avancé",
  },
  {
    title: "Lecture des États Financiers",
    duration: "1 jour",
    audience: "Dirigeants non-financiers",
    level: "Débutant",
  },
];

export { blogPosts } from "./blog-posts";

export const trainingCalendar = [
  { date: "15 Juin 2026", course: "Excel Avancé & Modélisation", spots: 12 },
  { date: "22 Juin 2026", course: "Power BI & Power Query", spots: 10 },
  { date: "06 Juillet 2026", course: "Contrôle de Gestion", spots: 15 },
];

export const aboutMission =
  "Transformer les chiffres en décisions stratégiques pour améliorer durablement vos performances.";

export const aboutValues = [
  { title: "Expertise", desc: "Approche rigoureuse et sur-mesure" },
  { title: "Engagement", desc: "Des solutions concrètes pour des résultats durables" },
  { title: "Intégrité", desc: "Éthique et confidentialité" },
  { title: "Impact", desc: "La performance au cœur de chaque action" },
];
