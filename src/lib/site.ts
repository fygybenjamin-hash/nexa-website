export const SITE = {
  name: "NEXA Performance Consulting",
  tagline: "Votre partenaire de réussite",
  subtitle: "Transformer les chiffres en décisions stratégiques.",
  phone: "76 869 79 15",
  phoneIntl: "+221 76 869 79 15",
  email: "nexapc25@outlook.com",
  location: "Sénégal – Espace UEMOA",
  whatsapp: "https://wa.me/221768697915",
  linkedin: "https://www.linkedin.com/company/nexa-performance-consulting",
  facebook: "https://www.facebook.com/profile.php?id=61590243485330",
  pillars: "EXPERTISE · ENGAGEMENT · PERFORMANCE",
} as const;

export const socialLinks = [
  {
    label: "LinkedIn",
    href: SITE.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "Facebook",
    href: SITE.facebook,
    icon: "facebook" as const,
  },
] as const;

export const navLinks = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#services", label: "Services" },
  { href: "/formations", label: "Formations" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#temoignages", label: "Témoignages" },
  { href: "/#contact", label: "Contact" },
] as const;
