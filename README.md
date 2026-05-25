# NEXA Performance Consulting — Site vitrine

Site professionnel Next.js 15 pour NEXA Performance Consulting.

## Technologies

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Framer Motion
- Lucide React
- Swiper.js
- EmailJS (formulaire de contact)

## Démarrage

```bash
cd nexa-website
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Configuration EmailJS

1. Créer un compte sur [emailjs.com](https://www.emailjs.com/)
2. Copier `.env.example` vers `.env.local`
3. Renseigner les clés EmailJS

Sans configuration, le formulaire ouvre le client mail par défaut.

## Structure

- `/` — Page d'accueil (toutes les sections)
- `/services/[slug]` — Pages détaillées des 4 services
- `/formations` — Catalogue et calendrier
- `/mentions-legales` — Mentions légales

## Images

Visuels web dans `public/images/` (hero, à propos, formations, un visuel par service dans `public/images/services/`).

Les anciens flyers (`flyer-nexa.png`, `presentation-nexa.png`) peuvent rester dans `public/images/legacy/` pour archive ou brochure PDF — ils ne sont plus utilisés sur le site.

## Déploiement

```bash
npm run build
npm start
```

Recommandé : Vercel, Netlify ou hébergement Node.js.
